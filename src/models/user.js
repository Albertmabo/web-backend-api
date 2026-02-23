import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({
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
  email: {
    type: String,
    required: [true, "E-mail cannot be empty"],
    unique: true,
  },
  role: {
    type: String,
    required: [true, "Must provide a role"],
    enum: ["admin", "user"],
  },
  password: {
    type: String,
    required: [true, "Must provide the password"],
    select: false,
  },
  confirmPassword: {
    required: [true, "Must provide the confirm password"],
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
  return false;
};

const User = mongoose.model("User", userSchema);
export default User;
