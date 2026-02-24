import Joi from "joi";

const signUpUserInputValidation = Joi.object({
  firstName: Joi.string().trim().max(20).min(4).required().messages({
    "string.base": "First Name must be string",
    "string.empty": "First Name cannot be empty",
    "any.required": "First name is required",
    "string.max": "First name cannot be more then 20 character",
    "string.min": "First name cannot be less then 4 character",
  }),
  lastName: Joi.string().trim().max(20).min(4).required().messages({
    "string.base": "Last Name must be string",
    "string.empty": "Last Name cannot be empty",
    "any.required": "Last name is required",
    "string.max": "Last name cannot be more then 20 character",
    "string.min": "Last name cannot be less then 4 character",
  }),

  email: Joi.string().email().trim().required().messages({
    "string.base": "Email must be string",
    "string.empty": "Email cannot be empty",
    "any.required": "Email is required",
  }),
  role: Joi.string()
    .valid("admin", "user")
    .required()
    .default("user")
    .messages({
      "string.base": "Role must be string",
      "string.empty": "Role cannot be empty",
      "any.only": "Role must be one of the allowed",
    }),

  password: Joi.string().trim().min(6).required().messages({
    "string.base": "Password must be string",
    "string.empty": "Password cannot be empty",
    "any.required": "Password is required",
    "string.min": "Password cannot be less then 6 character",
  }),
  confirmPassword: Joi.string().trim().min(6).required().messages({
    "string.base": "Confirm Password must be string",
    "string.empty": "Confirm Password cannot be empty",
    "any.required": "Confirm Password is required",
    "string.min": "Confirm Password cannot be less then 6 character",
  }),
  isPasswordChangedAt: Joi.date().optional().messages({
    "data.base": "Password Change Date of must be of type Date",
  }),
});

export default signUpUserInputValidation;
