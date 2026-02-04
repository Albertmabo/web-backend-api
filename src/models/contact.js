import mongoose from "mongoose";

const contactScheme = new mongoose.Schema({
  email: {
    type: String,
    requred: true,
  },
  name: {
    type: String,
    requred: true,
  },
  subject: {
    type: String,
    requred: true,
  },
  message: {
    type: String,
    requred: true,
  },
});

const Contact = mongoose.model("contactUs", contactScheme);
export default Contact;
