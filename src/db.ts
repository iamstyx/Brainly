import mongoose, { model, Schema } from "mongoose";
import dotenv from "dotenv";

dotenv.config();
// Create User Modal and Schema
mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/secondbrain")
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });

const UserSchema = new Schema({
  username: { type: String, unique: true },
  password: String,
});

export const UserModel = model("User", UserSchema);

const ContentSchema = new Schema({
  title: String,
  link: String,
  type: String,
  body: String,
  tags: [{ type: mongoose.Types.ObjectId, ref: "Tag" }],
  userId: { type: mongoose.Types.ObjectId, ref: "User" },
});

export const ContentModel = model("Content", ContentSchema);
