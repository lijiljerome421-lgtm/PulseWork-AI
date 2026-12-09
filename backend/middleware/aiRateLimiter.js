import {rateLimit} from "express-rate-limit";

const aiRateLimiter=rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minutes
    limit:2, // limit each IP to 2 requests per windowMs
    standardHeaders:true,
    legacyHeaders:false,
    message:{
        success:false,
        message:"Too many  AI request.Please try again later"
    }
});

export default aiRateLimiter;