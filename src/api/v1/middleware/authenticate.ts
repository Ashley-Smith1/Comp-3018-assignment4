import { Request, Response, NextFunction } from "express";
import { DecodedIdToken } from "firebase-admin/auth";
import { auth } from "../../../config/firebaseConfig";
import { AuthenticationError } from "../errors/errors";
import {
  getErrorMessage,
  getErrorCode
} from "../utils/errorUtils";

/**
 * Middleware to authenticate users with Firebase ID tokens.
 */
const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    const token: string | undefined =
      authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : undefined;

    // Check if a token was provided
    if (!token) {
      next(
        new AuthenticationError(
          "Unauthorized: No token provided",
          "TOKEN_NOT_FOUND"
        )
      );
      return;
    }

    // Verify token with Firebase
    const decodedToken: DecodedIdToken =
      await auth.verifyIdToken(token);

    // Store user information
    res.locals.uid = decodedToken.uid;
    res.locals.role = decodedToken.role;

    next();
  } catch (error: unknown) {
    if (error instanceof AuthenticationError) {
      next(error);
    } else if (error instanceof Error) {
      // Keep the detailed Firebase code available for debugging
      console.error("Firebase authentication:", getErrorCode(error));

      next(
        new AuthenticationError(
          `Unauthorized: ${getErrorMessage(error)}`,
          "TOKEN_INVALID"
        )
      );
    } else {
      next(
        new AuthenticationError(
          "Unauthorized: Invalid token",
          "TOKEN_INVALID"
        )
      );
    }
  }
};

export default authenticate;