import express from "express";
import { consoleLogger, accessLogger, errorLogger } from "./api/v1/middleware/logger";
import loanRoutes from "./api/v1/routes/loan.routes";
import errorHandler from "./api/v1/middleware/errorHandler";

const app = express();

// Import the new userRoutes
import userRoutes from "./api/v1/routes/userRoutes";

// Mount the user routes under /users
app.use("/api/v1/users", userRoutes);

// Import the new adminRoutes
import adminRoutes from "./api/v1/routes/adminRoutes";

// Mount the admin routes under /admin
app.use("/api/v1/admin", adminRoutes);

// Logging middleware
if (process.env.NODE_ENV === "production") {
  // In production, log to files
  app.use(accessLogger);
  app.use(errorLogger);
} else {
  // In development, log to console
  app.use(consoleLogger);
}

// Body parsing middleware
app.use(express.json());

// Public health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

// Loan application routes
app.use("/api/v1/loans", loanRoutes);

// Global error handler must be last
app.use(errorHandler);

export default app;