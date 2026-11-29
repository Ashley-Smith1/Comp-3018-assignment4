import { Request, Response } from "express";
import authenticate from "../src/api/v1/middleware/authenticate";
import { auth } from "../src/config/firebaseConfig";
import { AuthenticationError } from "../src/api/v1/errors/errors";

// Mock Firebase authentication
jest.mock("../src/config/firebaseConfig", () => ({
  auth: {
    verifyIdToken: jest.fn(),
  },
}));

describe("authenticate middleware", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let nextFunction: jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();

    mockRequest = {
      headers: {},
    };

    mockResponse = {
      locals: {},
    };

    nextFunction = jest.fn();
  });

  it("returns an error when no token is provided", async () => {
    await authenticate(
      mockRequest as Request,
      mockResponse as Response,
      nextFunction
    );

    expect(nextFunction).toHaveBeenCalledWith(
      expect.any(AuthenticationError)
    );

    const error = nextFunction.mock.calls[0][0];

    expect(error.code).toBe("TOKEN_NOT_FOUND");
    expect(error.statusCode).toBe(401);
  });

  it("allows a valid Firebase token", async () => {
    mockRequest.headers = {
      authorization: "Bearer validToken",
    };

    (auth.verifyIdToken as jest.Mock).mockResolvedValue({
      uid: "user123",
      role: "admin",
    });

    await authenticate(
      mockRequest as Request,
      mockResponse as Response,
      nextFunction
    );

    expect(mockResponse.locals?.uid).toBe("user123");
    expect(mockResponse.locals?.role).toBe("admin");
    expect(nextFunction).toHaveBeenCalledWith();
  });

  it("rejects an invalid Firebase token", async () => {
    mockRequest.headers = {
      authorization: "Bearer invalidToken",
    };

    (auth.verifyIdToken as jest.Mock).mockRejectedValue(
      new Error("Invalid token")
    );

    await authenticate(
      mockRequest as Request,
      mockResponse as Response,
      nextFunction
    );

    const error = nextFunction.mock.calls[0][0];

    expect(error).toBeInstanceOf(AuthenticationError);
    expect(error.code).toBe("TOKEN_INVALID");
    expect(error.statusCode).toBe(401);
  });
});