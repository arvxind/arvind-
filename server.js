const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

const taskRoutes = require("./routes/taskRoutes");
app.use("/api/tasks", taskRoutes);


// Database connect
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("Task Manager API is running");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
