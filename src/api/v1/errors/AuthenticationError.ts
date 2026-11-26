import { AppError } from "./AppError";

export class AuthenticationError extends AppError {
  constructor(
    message: string = "Authentication required",
    errorCode: string = "TOKEN_NOT_FOUND"
  ) {
    super(message, 401, errorCode);

    this.name = "AuthenticationError";
  }
}