// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import bcrypt from "bcrypt"; // ✅ for password hashing

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// // MongoDB connection
// mongoose
//   .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => console.error(err));

// // Schema
// const userSchema = new mongoose.Schema({
//   name: String,
//   age: Number,
//   email: { type: String, unique: true },
//   country: String,
//   username: String,
//   password: String,
// });

// const User = mongoose.model("User", userSchema);

// //
// // ✅ Register Route
// //
// app.post("/register", async (req, res) => {
//   try {
//     const { name, age, email, country, username, password } = req.body;

//     // Check if email already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ error: "User already exists with this email" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({ name, age, email, country, username, password: hashedPassword });
//     await newUser.save();

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error during registration" });
//   }
// });

// //
// // ✅ Login Route
// //
// app.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });

//     if (!user) {
//       return res.status(400).json({ error: "Email or password is incorrect" });
//     }

//     // ✅ Simple plain-text password check (temporary)
//     if (password !== user.password) {
//       return res.status(400).json({ error: "Email or password is incorrect" });
//     }

//     res.json({ message: "Login successful", user });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server error during login" });
//   }
// });


// app.listen(process.env.PORT || 5000, () => console.log("🚀 Server running"));

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Fix __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error(err));

// ✅ User Schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: { type: String, unique: true },
  country: String,
  username: String,
  password: String,
  avatarUrl: { type: String, default: "" },
});

const User = mongoose.model("User", userSchema);

// ✅ Multer Setup (for Avatar Upload)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ✅ Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//
// ------------------- API ROUTES -------------------
//

// ✅ Register
app.post("/register", async (req, res) => {
  try {
    const { name, age, email, country, username, password } = req.body;

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      age,
      email,
      country,
      username,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({ message: "✅ User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during registration" });
  }
});

// ✅ Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ error: "Email or password is incorrect" });
    }

    // Compare hashed password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ error: "Email or password is incorrect" });
    }

    res.json({ message: "✅ Login successful", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error during login" });
  }
});

// ✅ Avatar Upload
app.post("/upload-avatar", upload.single("avatar"), async (req, res) => {
  try {
    const { email } = req.body;
    const avatarUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    await User.updateOne({ email }, { avatarUrl });

    res.json({ message: "✅ Avatar updated", avatarUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Avatar upload failed" });
  }
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
