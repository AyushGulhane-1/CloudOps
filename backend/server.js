
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

require("dotenv").config();

const connectDB = require("./config/db");

const projectRoutes = require("./routes/projectRoutes");
const deploymentRoutes = require("./routes/deploymentRoutes");
const incidentRoutes = require("./routes/incidentRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// Security: HTTP response headers
app.use(helmet());

// CORS: Allow requests only from the React frontend
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Parse incoming JSON
app.use(express.json());

// API rate limiter: 100 requests per 15 minutes per IP
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply rate limiting to API routes
app.use("/api", apiLimiter);

// API routes — existing functionality preserved
app.use("/api/projects", projectRoutes);
app.use("/api/deployments", deploymentRoutes);
app.use("/api/incidents", incidentRoutes);

// Root test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "WELCOME TO CloudOps API",
    status: "SERVER IS RUNNING",
  });
});

app.use(errorHandler);
// Start server after database connects
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`CloudOps server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
