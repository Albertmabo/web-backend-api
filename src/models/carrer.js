import { application } from "express";
import mongoose from "mongoose";

const carrerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: [true, "Please enter your first name"],
    trim: true,
    maxlength: [20, "First Name cannot be greater then 20 character"],
    minlength: [2, "First Name cannot be less then 2 characters"],
  },
  lastName: {
    type: String,
    required: [true, "Please enter your last name"],
    trim: true,
    maxlength: [20, "Last Name cannot be greater then 20 character"],
    minlength: [2, "Last Name cannot be less then 2 characters"],
  },
  phoneNo: {
    type: String,
    required: true,
    minlength: [10, "Phone number cannot be less than 10 characters"],
    maxlength: [20, "Phone number cannot be greater than 20 characters"],
  },
  position: {
    type: String,
    required: [true, "Please enter the position"],
    trim: true,
    minlength: [3, "Position cannot be less than 3 characters"],
    maxlength: [50, "Position cannot be greater than 50 characters"], 
  },

  email: {
    type: String,
    required: [true, "Please enter your email address"],
    lowercase: true,
  },
  experiance: {
    type: String,
    required: [true, "Please enter your email address"],
    enum: ["Graduate", "1-2", "3-5", "5-8", "8+"],
  },
  coverLetter: {
    type: String,
    required: true,
    minlength: [10, "Phone number cannot be less then 10 charcters"],
    maxlength: [300, "Phone number cannot be greater then 14 characters"],
  },
  cv: {
    type: String,
  },
  applicationReviewed:{
    type: Boolean,
  },
  status:{
    type: String,
    enum:["Accepted", "Processing", "Rejected", "Hire"],
    required:[true]
  }
});

carrerSchema.pre('save', function(){
  if(this.status != "Accepted") {
    this.applicationReviewed = true
  }else{
     this.applicationReviewed = false
  }
})

const Carrer = mongoose.model("Carrer", carrerSchema);
export default Carrer;
