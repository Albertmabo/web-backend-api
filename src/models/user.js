import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
  },
  role: {
    type:String,
    enum: ["admin", "user"],
  },
  password: {
    type: String,
  },
  confirmPassword: {
    type: String,
  },
});

const User = mongoose.model("User", userSchema);
export default User;