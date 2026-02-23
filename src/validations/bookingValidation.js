
import Joi from "joi";
const bookingInputValidation = Joi.object({
  customer: Joi.object({
    customerName: Joi.string().trim().max(30).min(2).required().messages({
      "string.base": "Customer Name must be string",
      "string.empty": "Customer Name cannot be empty",
      "any.required": "Customer Name is required",
      "string.max": "Customer Name cannot be longer than 30 characters",
      "string.min": "Customer Name must be greater than 2 characters",
    }),
    jobTitle: Joi.string().trim().max(30).min(2).required().messages({
      "string.base": "Job title must be string",
      "string.empty": "Job title cannot be empty",
      "any.required": "Please provide your job role in your originzation",
      "string.max": "Job title cannot be greater then 30 charcaters",
      "string.min": "Job title cannot be less then 3 charcter",
    }),
    email: Joi.string().email().trim().lowercase().required().messages({
      "string.base": "Email must be string",
      "string.empty": "Email id field cannot be empty",
      "any.required": "Must provide the Email address",
    }),
    customerContactNo: Joi.string().trim().max(15).min(6).required().messages({
      "string.base": "Customer Contact No must be a string",
      "string.empty": "Customer Contact No cannot be empty",
      "any.required": "Customer Contact No cannot be empty",
      "string.max": "Contact number cannot be exceed 15 chracter",
      "string.min": "Contact number cannot be less then 5 charcter",
    }),
  }),

  organizationDetail: Joi.object({
    organizationName: Joi.string().trim().min(2).max(20).optional().messages({
      "string.base": "Organization name must be a string",
      "string.empty": "Organization name cannot be empty",
      "string.min": "Organization name must be at less then 2 characters",
      "string.max": "Organization name cannot exceed 20 characters",
    }),
    location: Joi.string()
      .trim()
      .valid(
        "Nepal",
        "United States of America",
        "Canada",
        "Australia",
        "United Kingdom",
        "Other",
      )
      .optional()
      .messages({
        "string.base": "Organization location must be a string",
        "string.empty": "Organization location cannot be empty",
      }),

    organizationContactNo: Joi.string()
      .trim()
      .max(15)
      .min(6)
      .optional()
      .messages({
        "string.base": "Organization contact number must be a string",
        "string.empty": "Organization contact number cannot be empty",
        "string.max":
          "Organization Contact number cannot be grater then 15 chracter",
        "string.min":
          "Organization Contact number cannot be less then 5 charcter",
      }),
  }),

  services: Joi.string()
    .valid(
      "software_development",
      "web_development",
      "cloud_services",
      "ai_solutions",
      "it_consulting",
      "data_analytics",
    )
    .required()
    .messages({
      "string.base": "services detail be a string",
      "string.empty": "services detail cannot be empty",
      "any.required": "services detail is requied",
    }),

  termsAndCondition: Joi.boolean().required().valid(true).messages({
    "boolean.base": "Terms and condition must be boolean",
    "any.only": "Please accept the terms and conditions",
  }),

  newsLetter: Joi.boolean().optional().default(false).messages({
    "boolean.base": "News letter must be boolean",
  }),
});

export default bookingInputValidation;