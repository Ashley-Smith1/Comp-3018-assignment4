import express from "express";
import { consoleLogger, fileLogger } from "./api/v1/middleware/logger";
import loanRoutes from "./api/v1/routes/loan.routes";
import errorHandler from "./api/v1/middleware/errorHandler";

const app = express();

// Middleware
app.use(express.json());
app.use(consoleLogger);
app.use(fileLogger);

// Public health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "High-Risk Loan Monitoring API is running"
  });
});

// Loan application routes
app.use("/api/v1/loans", loanRoutes);

// Global error handler must be last
app.use(errorHandler);

export default app;