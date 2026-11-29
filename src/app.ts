import express from "express";

import {
  consoleLogger,
  accessLogger,
  errorLogger
} from "./api/v1/middleware/logger";

import loanRoutes from "./api/v1/routes/loan.routes";
import userRoutes from "./api/v1/routes/userRoutes";
import adminRoutes from "./api/v1/routes/adminRoutes";
import authRoutes from "./api/v1/routes/authRoutes";
import errorHandler from "./api/v1/middleware/errorHandler";

const app = express();

// Logging middleware
if (process.env.NODE_ENV === "production") {
  app.use(accessLogger);
  app.use(errorLogger);
} else {
  app.use(consoleLogger);
}

// Allow Express to read JSON request bodies
app.use(express.json());

// Public health check
app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Public authentication routes
app.use("/api/v1/auth", authRoutes);

// Protected application routes
app.use("/api/v1/loans", loanRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/admin", adminRoutes);

// Error handler must always be last
app.use(errorHandler);

export default app;