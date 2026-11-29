import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { AuthenticationError } from "../errors/errors";
import { getErrorMessage, getErrorCode } from "../utils/errorUtils";

const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authorization = req.headers.authorization;

  // Check if a Bearer token was provided
  if (!authorization || !authorization.startsWith("Bearer ")) {
    next(
      new AuthenticationError(
        "Unauthorized: No token provided",
        "TOKEN_NOT_FOUND"
      )
    );
    return;
  }

  const token = authorization.split(" ")[1];

  try {
    // Verify the Firebase ID token
    const decodedToken = await auth.verifyIdToken(token);

    // Store user information for authorization
    res.locals.uid = decodedToken.uid;
    res.locals.role = decodedToken.role;

    next();
  } catch (error) {
    console.error(
      "Authentication error:",
      getErrorMessage(error),
      getErrorCode(error)
    );

    next(
      new AuthenticationError(
        "Unauthorized: Invalid token",
        "TOKEN_INVALID"
      )
    );
  }
};

export default authenticate;