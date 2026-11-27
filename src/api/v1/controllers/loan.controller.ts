import { Request, Response, NextFunction } from "express";
import { loans } from "../models/loan.data";
import { AppError } from "../errors/errors";
import { HTTP_STATUS } from "../../../constants/httpConstants";

// Get all loan applications
export const getAllLoans = (
  req: Request,
  res: Response
): void => {
  res.status(HTTP_STATUS.OK).json(loans);
};

// Get one loan application by ID
export const getLoanById = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);
  const loan = loans.find((loan) => loan.id === id);

  if (!loan) {
    next(
      new AppError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        HTTP_STATUS.NOT_FOUND
      )
    );
    return;
  }

  res.status(HTTP_STATUS.OK).json(loan);
};

// Create a new loan application
export const createLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { applicant, amount, status } = req.body ?? {};

  if (
    typeof applicant !== "string" ||
    !applicant.trim() ||
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    typeof status !== "string" ||
    !status.trim()
  ) {
    next(
      new AppError(
        "Valid applicant, amount, and status are required",
        "INVALID_LOAN_DATA",
        HTTP_STATUS.BAD_REQUEST
      )
    );
    return;
  }

  const newLoan = {
    id: Math.max(0, ...loans.map((loan) => loan.id)) + 1,
    applicant,
    amount,
    status,
    createdAt: new Date().toISOString()
  };

  loans.push(newLoan);

  res.status(HTTP_STATUS.CREATED).json(newLoan);
};

// Update an existing loan application
export const updateLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);
  const loan = loans.find((loan) => loan.id === id);

  if (!loan) {
    next(
      new AppError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        HTTP_STATUS.NOT_FOUND
      )
    );
    return;
  }

  const { applicant, amount, status } = req.body ?? {};

  if (
    typeof applicant !== "string" ||
    !applicant.trim() ||
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    typeof status !== "string" ||
    !status.trim()
  ) {
    next(
      new AppError(
        "Valid applicant, amount, and status are required",
        "INVALID_LOAN_DATA",
        HTTP_STATUS.BAD_REQUEST
      )
    );
    return;
  }

  loan.applicant = applicant;
  loan.amount = amount;
  loan.status = status;

  res.status(HTTP_STATUS.OK).json(loan);
};

// Delete a loan application
export const deleteLoan = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const id = Number(req.params.id);
  const index = loans.findIndex((loan) => loan.id === id);

  if (index === -1) {
    next(
      new AppError(
        "Loan application not found",
        "LOAN_NOT_FOUND",
        HTTP_STATUS.NOT_FOUND
      )
    );
    return;
  }

  loans.splice(index, 1);

  res.status(HTTP_STATUS.OK).json({
    message: "Loan application deleted successfully"
  });
};