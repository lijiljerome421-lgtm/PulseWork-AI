import mongoose from "mongoose";
import { PDFParse } from "pdf-parse";

import Document from "../models/Document.js";
import Chunk from "../models/Chunk.js";

import {
    createEmbedding,
    generateAnswer
} from "../services/geminiService.js";

// Split PDF text into chunks
const splitText = (text) => {
    const words = text.split(/\s+/);
    const chunks = [];

    for (let i = 0; i < words.length; i += 150) {
        chunks.push(words.slice(i, i + 150).join(" "));
    }

    return chunks;
};

const cosineSimilarity = (left, right) => {
    if (!Array.isArray(left) || !Array.isArray(right) || left.length !== right.length || !left.length) {
        return null;
    }

    let dotProduct = 0;
    let leftMagnitude = 0;
    let rightMagnitude = 0;

    for (let i = 0; i < left.length; i += 1) {
        dotProduct += left[i] * right[i];
        leftMagnitude += left[i] ** 2;
        rightMagnitude += right[i] ** 2;
    }

    if (!leftMagnitude || !rightMagnitude) {
        return null;
    }

    return dotProduct / (Math.sqrt(leftMagnitude) * Math.sqrt(rightMagnitude));
};

const isDocumentOverviewQuestion = (question) =>
    /\b(summar(?:y|ize|ise)|overview)\b|^\s*tell me about\s+(?:(?:this|the)\s+)?(?:pdf|document)\b|^\s*what\s+(?:is|does)\s+(?:(?:this|the)\s+)?(?:pdf|document)\s+(?:about|contain)/i.test(question);

const selectRepresentativeChunks = (chunks, limit = 12) => {
    if (chunks.length <= limit) {
        return chunks;
    }

    const step = (chunks.length - 1) / (limit - 1);
    return Array.from(
        { length: limit },
        (_, index) => chunks[Math.round(index * step)]
    );
};

// Upload PDF document
export const uploadDocument = async (req, res) => {
    let document;

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload a PDF"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        let result;

        try {
            result = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const pdfText = result.text;

        if (!pdfText?.trim()) {
            return res.status(400).json({
                message: "No readable text found in PDF"
            });
        }

        const textChunks = splitText(pdfText);

        document = await Document.create({
            userId: String(req.userId),
            fileName: req.file.originalname
        });

        const chunkDocuments = [];

        for (const text of textChunks) {
            const embedding = await createEmbedding(
                text,
                "RETRIEVAL_DOCUMENT"
            );

            chunkDocuments.push({
                documentId: document._id,
                userId: String(req.userId),
                text,
                embedding
            });
        }

        await Chunk.insertMany(chunkDocuments);

        return res.status(201).json({
            message: "PDF uploaded successfully",
            documentId: document._id,
            fileName: document.fileName,
            totalChunks: chunkDocuments.length
        });

    } catch (error) {
        console.log("Upload Error:", error);

        if (document) {
            await Chunk.deleteMany({
                documentId: document._id
            });

            await Document.findByIdAndDelete(document._id);
        }

        return res.status(500).json({
            message: "PDF upload failed",
            error: error.message
        });
    }
};

// Ask question from uploaded PDF
export const askQuestion = async (req, res) => {
    try {
        const { question, documentId } = req.body;

        if (!req.userId) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        if (!question?.trim() || !documentId) {
            return res.status(400).json({
                message: "Question and document ID required"
            });
        }

        if (!mongoose.isValidObjectId(documentId)) {
            return res.status(400).json({
                message: "Invalid document ID"
            });
        }

        const document = await Document.findOne({
            _id: documentId,
            userId: String(req.userId)
        });

        if (!document) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }

        let chunks;

        if (isDocumentOverviewQuestion(question)) {
            const storedChunks = await Chunk.find({
                documentId: document._id,
                userId: String(req.userId)
            })
                .select("text")
                .sort({ _id: 1 })
                .lean();

            chunks = selectRepresentativeChunks(storedChunks);
        } else {
            const embedding = await createEmbedding(
                question,
                "RETRIEVAL_QUERY"
            );

            chunks = await Chunk.aggregate([
                {
                    $vectorSearch: {
                        index: "vector_index",
                        path: "embedding",
                        queryVector: embedding,
                        numCandidates: 100,
                        limit: 6,
                        filter: {
                            $and: [
                                {
                                    userId: {
                                        $eq: String(req.userId)
                                    }
                                },
                                {
                                    documentId: {
                                        $eq: document._id
                                    }
                                }
                            ]
                        }
                    }
                }
            ]);

            if (chunks.length === 0) {
                const storedChunks = await Chunk.find({
                    documentId: document._id,
                    userId: String(req.userId)
                })
                    .select("text embedding")
                    .lean();

                chunks = storedChunks
                    .map(chunk => ({
                        ...chunk,
                        similarity: cosineSimilarity(embedding, chunk.embedding)
                    }))
                    .filter(chunk => chunk.similarity !== null)
                    .sort((left, right) => right.similarity - left.similarity)
                    .slice(0, 6);
            }
        }

        if (chunks.length === 0) {
            return res.json({
                question,
                answer: "Answer not found in uploaded document."
            });
        }

        const context = chunks
            .map(chunk => chunk.text)
            .join("\n");

        const answer = await generateAnswer(
            question,
            context
        );

        return res.json({
            question,
            answer
        });

    } catch (error) {
        console.log("Question Error:", error);

        return res.status(500).json({
            message: "Question answering failed",
            error: error.message
        });
    }
};