
const errorHandler = (err,req,res,next) => {
    console.error(err);

    const candidateStatus = err.statusCode || err.status;
    const statusCode = Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599
        ? candidateStatus
        : 500;

    res.status(statusCode).json({
        "message":err.message || "Internal Server Error",
        "success":false
    })
}

export default errorHandler
