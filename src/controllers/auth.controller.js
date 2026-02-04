import User from "../models/user.js";
import asyncErrorHandler from "../utils/asyncErrorHandler.js";

const signUp = asyncErrorHandler(async (req, res) => {
  console.log("Hit");

  const user = await User.create(req.body);


  res.status(201).json({
    success: true,
    message: "User Created successfully",
    data: user,
  });
});

export { signUp };
