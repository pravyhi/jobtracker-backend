const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// load .env variables
dotenv.config();

const app = express();

// middlewares
app.use(cors());
app.use(express.json()); // to read JSON body

// routes
const jobsRouter = require("./routes/jobs");
app.use("/api/jobs", jobsRouter);

// simple test route
app.get("/", (req, res) => {
  res.send("Job Tracker API is running");
});

// get values from .env
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// connect to MongoDB and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
  });
