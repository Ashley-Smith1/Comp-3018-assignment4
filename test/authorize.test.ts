import { Request, Response } from "express";
import isAuthorized from "../src/api/v1/middleware/authorize";
import { AuthorizationError } from "../src/api/v1/errors/errors";

describe("isAuthorized middleware", () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let nextFunction: jest.Mock;

  beforeEach(() => {
    mockRequest = { params: {} };
    mockResponse = { locals: {} };
    nextFunction = jest.fn();
  });

  it("should call next() when user has required role", () => {
    // Arrange
    mockResponse.locals = {
      uid: "user123",
      role: "admin"
    };

    const middleware = isAuthorized({
      hasRole: ["admin", "manager"]
    });

    // Act
    middleware(
      mockRequest as Request,
      mockResponse as Response,
      nextFunction
    );

    // Assert
    expect(nextFunction).toHaveBeenCalledWith();
  });

  it("should return an error when the user has the wrong role", () => {
    // Arrange
    mockResponse.locals = {
      uid: "user123",
      role: "officer"
    };

    const middleware = isAuthorized({
      hasRole: ["admin", "manager"]
    });

    // Act
    middleware(
      mockRequest as Request,
      mockResponse as Response,
      nextFunction
    );

    // Assert
    expect(nextFunction).toHaveBeenCalledWith(
      expect.any(AuthorizationError)
    );

    const error = nextFunction.mock.calls[0][0];

    expect(error.code).toBe("INSUFFICIENT_ROLE");
    expect(error.statusCode).toBe(403);
  });

  it("should return an error when the user has no role", () => {
    // Arrange
    mockResponse.locals = {
      uid: "user123"
    };

    const middleware = isAuthorized({
      hasRole: ["admin"]
    });

    // Act
    middleware(
      mockRequest as Request,
      mockResponse as Response,
      nextFunction
    );

    // Assert
    expect(nextFunction).toHaveBeenCalledWith(
      expect.any(AuthorizationError)
    );

    const error = nextFunction.mock.calls[0][0];

    expect(error.code).toBe("ROLE_NOT_FOUND");
    expect(error.statusCode).toBe(403);
  });
});