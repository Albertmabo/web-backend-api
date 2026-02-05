import CustomError from "../utils/CustomError.js";
const userRbac = (req, res, next) => {
  if (req.user.role === "user") {
    next();
  } else {
    throw new CustomError("Unauthorized access", 403);
  }
};

const adminRbac = (req, res, next) => {
  if (req.user.role === "admin") {
    next();
  } else {
    throw new CustomError("Unauthorized access", 403);
  }
};

const adminAndUserRbac = (req, res, next) => {
  if (req.user.role === "admin" || req.user.role === "user") {
    next();
  } else {
    throw new CustomError("Unauthorized access", 403);
  }
};

export { userRbac, adminRbac, adminAndUserRbac };
