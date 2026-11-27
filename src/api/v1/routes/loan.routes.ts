import { Router } from "express";

import {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan
} from "../controllers/loan.controller";

import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router = Router();

// Get all loans
router.get(
  "/",
  authenticate,
  getAllLoans
);

// Get one loan by ID
router.get(
  "/:id",
  authenticate,
  getLoanById
);

// Create a new loan
router.post(
  "/",
  authenticate,
  isAuthorized({ hasRole: ["admin", "manager"] }),
  createLoan
);

// Update an existing loan
router.put(
  "/:id",
  authenticate,
  isAuthorized({ hasRole: ["admin", "manager"] }),
  updateLoan
);

// Delete a loan
router.delete(
  "/:id",
  authenticate,
  isAuthorized({ hasRole: ["admin", "manager"] }),
  deleteLoan
);

export default router;