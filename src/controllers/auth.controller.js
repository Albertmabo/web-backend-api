import User from "../models/user.js";
import asyncErrorHandler from "../utils/asyncErrorHandler.js";
import CustomError from "../utils/CustomError.js";
import signToken from "../utils/signToken.js";
import jwt from "jsonwebtoken";
import signUpUserInputValidation from "../validations/signUpUser.validation.js";
import logInUserInputValidation from "../validations/logInUsers.validation.js";

//@desc    Sigh-up users
//@route   POST /api/v1/user/signup
//@access  public

const signUp = asyncErrorHandler(async (req, res) => {
  // input validaton
  const { error, value } = signUpUserInputValidation.validate(req.body, {
    abortEarly: true,
  });

  const user = await User.create(value);

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.SECRET_STRING,
    {
      expiresIn: process.env.JWT_EXPIRATION,
    },
  );

  user.password = undefined;

  res.status(201).json({
    success: true,
    message: "User Created successfully",
    data: user,
    token,
  });
});

//@desc    Login users
//@route   POST /api/v1/user/login
//@access  public

const logIn = asyncErrorHandler(async (req, res) => {
  // validation
  const { error, value } = logInUserInputValidation.validate(req.body, {
    abortEarly: true,
  });

  const { email, password } = value;
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new CustomError("Incorrect Email or password", 404);
  }

  const isMatch = await user.passwordMatch(password, user.password);

  if (!isMatch) {
    throw new CustomError("Incorrect Email or password", 404);
  }

  const token = await signToken(user._id, user.role);

  user.password = undefined;

  res.status(200).json({
    success: true,
    message: "User logged-in successfully",
    user,
    token,
  });
});

export { signUp, logIn };
