const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect MongoDB (NEW SYNTAX – no extra options)
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch(err => console.log("MongoDB Connection Error:", err));

// 2. Schema
const UserSchema = new mongoose.Schema({
  name: String
});

const User = mongoose.model("User", UserSchema);

// 3. Routes
app.get("/test", (req, res) => {
  res.send("Backend is working!");
});

app.post("/add-user", async (req, res) => {
  const user = new User({ name: req.body.name });
  await user.save();
  res.send("User saved!");
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// 4. Start Server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
