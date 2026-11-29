import { Request, Response, NextFunction } from "express";
import { loans } from "../models/loan.data";
import { Loan } from "../models/loan.model";
import { AppError } from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// Keep track of the next loan ID.
// The demo starts with ID 5 and creates ID 6.
let nextLoanId =
  Math.max(0, ...loans.map((loan) => loan.id)) + 1;

// GET all loans
export const getAllLoans = (
  req: Request,
  res: Response
): void => {
  res.status(HTTP_STATUS.OK).json({
    message: "Loan applications retrieved",
    count: loans.length,
    data: loans
  });
};

// GET one loan by ID
export const getLoanById = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);

  const loan = loans.find((loan) => loan.id === id);

  if (!loan) {
    return next(
      new AppError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        HTTP_STATUS.NOT_FOUND
      )
    );
  }

  res.status(HTTP_STATUS.OK).json({
    message: "Loan application retrieved",
    data: loan
  });
};

// POST create a loan
export const createLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { applicant, amount, status } = req.body;

  // Check that the required information was provided
  if (
    typeof applicant !== "string" ||
    applicant.trim() === "" ||
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    (status !== undefined &&
      (typeof status !== "string" ||
        !["pending", "under_review", "flagged"].includes(status)))
  ) {
    return next(
      new AppError(
        "Invalid loan application data",
        "INVALID_LOAN_DATA",
        HTTP_STATUS.BAD_REQUEST
      )
    );
  }

  const newLoan: Loan = {
    id: nextLoanId++,
    applicant: applicant.trim(),
    amount,
    status: status ?? "pending",
    createdAt: new Date().toISOString()
  };

  loans.push(newLoan);

  res.status(HTTP_STATUS.CREATED).json({
    message: "Loan application created",
    data: newLoan
  });
};

// PUT update a loan
export const updateLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);

  const loan = loans.find((loan) => loan.id === id);

  if (!loan) {
    return next(
      new AppError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        HTTP_STATUS.NOT_FOUND
      )
    );
  }

  const { applicant, amount, status } = req.body;

  // Validate any fields being updated
  if (
    (applicant !== undefined &&
      (typeof applicant !== "string" ||
        applicant.trim() === "")) ||
    (amount !== undefined &&
      (typeof amount !== "number" ||
        !Number.isFinite(amount) ||
        amount <= 0)) ||
    (status !== undefined &&
      (typeof status !== "string" ||
        !["pending", "under_review", "flagged"].includes(status)))
  ) {
    return next(
      new AppError(
        "Invalid loan application data",
        "INVALID_LOAN_DATA",
        HTTP_STATUS.BAD_REQUEST
      )
    );
  }

  if (applicant !== undefined) {
    loan.applicant = applicant.trim();
  }

  if (amount !== undefined) {
    loan.amount = amount;
  }

  if (status !== undefined) {
    loan.status = status;
  }

  res.status(HTTP_STATUS.OK).json({
    message: "Loan application updated",
    data: loan
  });
};

// DELETE a loan
export const deleteLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);

  const index = loans.findIndex((loan) => loan.id === id);

  if (index === -1) {
    return next(
      new AppError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        HTTP_STATUS.NOT_FOUND
      )
    );
  }

  const deletedLoan = loans.splice(index, 1)[0];

  res.status(HTTP_STATUS.OK).json({
    message: "Loan application deleted",
    data: deletedLoan
  });
};