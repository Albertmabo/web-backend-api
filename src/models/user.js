import mongoose from "mongoose";
import bcrypt from "bcrypt";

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
});

userSchema.pre('save', async function(){
    if(!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 12);
    this.confirmPassword = undefined;
})

const User = mongoose.model("User", userSchema);
export default User;
