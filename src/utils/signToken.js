import jwt from "jsonwebtoken";

const signToken = (id, role) => {
  console.log("Hit");

  return jwt.sign({ id, role }, process.env.SECRET_STRING, {
    expiresIn: process.env.JWT_EXPIRATION,
  });
};

export default signToken;
