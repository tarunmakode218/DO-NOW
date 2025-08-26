import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: { type: String, unique: true },
  country: String,
  username: { type: String, unique: true },
  password: String,
  avatarUrl: { type: String, default: "" } // ✅ new field
});

const User = mongoose.model("User", userSchema);
export default User;
