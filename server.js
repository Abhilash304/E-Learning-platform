const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Atlas connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/elearn";
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB error:", err));

// A simple route for the root URL
app.get("/", (req, res) => {
  res.send("Welcome to the E-Learning Backend API!");
});

// Routes
const courseRoutes = require("./routes/courseRoutes");
app.use("/api/courses", courseRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));