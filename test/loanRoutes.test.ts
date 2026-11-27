import request from "supertest";
import { Request, Response, NextFunction } from "express";
import app from "../src/app";
import {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan
} from "../src/api/v1/controllers/loan.controller";

// Mock the loan controller
jest.mock("../src/api/v1/controllers/loan.controller", () => ({
  getAllLoans: jest.fn((req, res) => res.status(200).send()),
  getLoanById: jest.fn((req, res) => res.status(200).send()),
  createLoan: jest.fn((req, res) => res.status(201).send()),
  updateLoan: jest.fn((req, res) => res.status(200).send()),
  deleteLoan: jest.fn((req, res) => res.status(200).send()),
}));

// Mock authentication middleware
jest.mock("../src/api/v1/middleware/authenticate", () => {
  return jest.fn(
    (req: Request, res: Response, next: NextFunction) => next()
  );
});

// Mock authorization middleware
jest.mock("../src/api/v1/middleware/authorize", () => {
  return jest.fn(
    () => (req: Request, res: Response, next: NextFunction) => next()
  );
});

describe("Loan Routes", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /api/v1/loans", () => {
    it("should call getAllLoans controller", async () => {
      await request(app)
        .get("/api/v1/loans")
        .set("Authorization", "Bearer mockedToken");

      expect(getAllLoans).toHaveBeenCalled();
    });
  });
});

jest.mock("../src/config/firebaseConfig", () => ({
  auth: {
    verifyIdToken: jest.fn(),
    getUser: jest.fn(),
    setCustomUserClaims: jest.fn(),
  },
}));

describe("GET /api/v1/loans/:id", () => {
  it("should call getLoanById controller", async () => {
    await request(app)
      .get("/api/v1/loans/1")
      .set("Authorization", "Bearer mockedToken");

    expect(getLoanById).toHaveBeenCalled();
  });
});

describe("POST /api/v1/loans", () => {
  it("should call createLoan controller", async () => {
    await request(app)
      .post("/api/v1/loans")
      .set("Authorization", "Bearer mockedToken")
      .send({
        applicant: "Jane Doe",
        amount: 75000,
        status: "pending"
      });

    expect(createLoan).toHaveBeenCalled();
  });
});

describe("PUT /api/v1/loans/:id", () => {
  it("should call updateLoan controller", async () => {
    await request(app)
      .put("/api/v1/loans/1")
      .set("Authorization", "Bearer mockedToken")
      .send({
        applicant: "John Smith",
        amount: 85000,
        status: "under_review"
      });

    expect(updateLoan).toHaveBeenCalled();
  });
});

describe("DELETE /api/v1/loans/:id", () => {
  it("should call deleteLoan controller", async () => {
    await request(app)
      .delete("/api/v1/loans/1")
      .set("Authorization", "Bearer mockedToken");

    expect(deleteLoan).toHaveBeenCalled();
  });
});