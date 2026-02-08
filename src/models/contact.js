import mongoose from "mongoose";

const contactScheme = new mongoose.Schema({
  email: {
    type: String,
    trim: true,
    lowercase: true,
    minlength: [3, "Email address must be at least 3 characters"],
    maxlength: [60, "Email address cannot exceed 60 charact ers"],
    required: [true, "Must provide the Email address"],
  },
  firstName: {
    type: String,
    trim: true,
    maxlength: [20, "First name cannot be longer than 20 characters"],
    minlength: [4, "First name must be greater than 4 characters"],
    required: [true, "Must provide the first name "],
  },
  lastName: {
    type: String,
    trim: true,
    maxlength: [20, "Last name cannot be longer than 60 characters"],
    minlength: [4, "Last name must be greater than 4 characters"],
    required: [true, "Must provide the last name"],
  },
  subject: {
    type: String,
    trim: true,
    maxlength: [60, "Subject cannot be longer than 60 characters"],
    minlength: [4, "Subject must be greater than 4 characters"],
    required: [true, "Must provide the subject"],
  },
  message: {
    type: String,
    trim: true,
    maxlength: [300, "Message cannot be longer than 300 characters"],
    minlength: [4, "Message must be greater than 4 characters"],
    required: [true, "Must provide the message"],
  },
});


const Contact = mongoose.model("contactUs", contactScheme);
export default Contact;
