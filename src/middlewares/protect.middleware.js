import CustomError from "../utils/CustomError.js";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import asyncErrorHandler from "../utils/asyncErrorHandler.js";

const protect = asyncErrorHandler(async (req, res, next) => {
  let testToken = req.headers.authorization;
  console.log(testToken);

  if (!testToken) {
    throw new CustomError("You are logged out", 401);
  }
  let token;
  if (testToken && testToken.startsWith("Bearer")) {
    console.log(testToken);

    token = testToken.split(" ")[1];
    console.log(testToken);
  }

  const decodedToken = jwt.verify(token, process.env.SECRET_STRING);
  console.log(decodedToken);

  const id = decodedToken.id;

  const user = await User.findById(id);
  if (!user) {
    throw new CustomError("No user please log in again", 400);
  }

  let passwordTime = user.passwordStatus(decodedToken.exp);
  if (passwordTime) {
    throw new CustomError("Please login again", 401);
  }

  next();
});
export default protect;
