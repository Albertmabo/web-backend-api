import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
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
    type: String,
    enum: ["admin", "user"],
  },
  password: {
    type: String,
    select: false,
  },
  confirmPassword: {
    validate: {
      validator: function (value) {
        return value === this.password;
      },
      message: "Password and confirm password did not match",
    },

    type: String,
  },
  isPasswordChangedAt: Date,
});

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
  this.confirmPassword = undefined;
});

userSchema.methods.passwordMatch = async function (pswd, pawdDb) {
  return await bcrypt.compare(pswd, pawdDb);
};

userSchema.methods.passwordStatus = function (expTime) {
  if (this.isPasswordChangedAt) {
    const passwordChangedTimestamp = this.isPasswordChangedAt.getTime() / 1000;
    console.log(passwordChangedTimestamp);
    return passwordChangedTimestamp > expTime;
  }
  return false
};

const User = mongoose.model("User", userSchema);
export default User;
