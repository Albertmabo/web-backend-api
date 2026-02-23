
import CustomError from "../utils/CustomError.js";

const notFound = (req,res,next)=>{
    throw new CustomError(`Cannot find route ${req.originalUrl} on server`, 404)
}

export default notFound;