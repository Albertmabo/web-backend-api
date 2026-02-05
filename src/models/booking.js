import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    customer: {
      customerName: {
        type: String,
        trim: true,
        maxlength: [30, "Name cannot be longer than 30 characters"],
        minlength: [2, "Name must be greater than 2 characters"],
        required: [true, "Must provide Name"],
      },
      jobTitle: {
        type: String,
        required: [true, "Please provide your job role in your originzation "],
        maxlength: [30, "Job title cannot be greater then 30 charcaters"],
        minlength: [2, "Job title cannot be less then 3 charcter."],
      },
      email: {
        type: String,
        trim: true,
        lowercase: true,
        maxlength: [60, "Email address must be greater than 3 characters"],
        required: [true, "Must provide the Email address"],
      },
      customerContactNo: {
        type: String,
        required: [true, "Please provie your contact number"],
        maxlength: [15, "Contact number cannot be grater then 15 chracter"],
        minlength: [6, "Contact number cannot be less then 5 charcter"],
      },
    },

    organizationDetail: {
      organizationName: {
        type: String,
        trim: true,
        maxlength: [30, "Name cannot be longer than 30 characters"],
        minlength: [2, "Name must be greater than 2 characters"],
      },
      location: {
        type: String,
        enum: [
          "Nepal",
          "United States of America",
          "Canada",
          "Australia",
          "United Kingdom",
          "Other",
        ],
      },
      organizationContactNo: {
        type: String,
        required: [true, "Please provie your contact organization number"],
        maxlength: [15, "Contact number cannot be grater then 15 chracter"],
        minlength: [6, "Contact number cannot be less then 5 charcter"],
      },
    },
    services: {
      type: String,
      enum: [
        "software_development",
        "web_development",
        "cloud_services",
        "ai_solutions",
        "it_consulting",
        "data_analytics",
      ],
      required: [true, "Must provie service"],
    },
    termsAndCondition: {
      type: Boolean,
      required: [true, "Please accept the terms and conditions"],
      validate: {
        validator: function (value) {
          return value === true;
        },
        message: "Please accept the terms and conditions",
      },
    },
    newsLetter: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

const booking = mongoose.model("Booking", bookingSchema)
export default booking;
