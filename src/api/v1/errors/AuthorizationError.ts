import { AppError } from "./AppError";

export class AuthorizationError extends AppError {
  constructor(
    message: string = "Access denied",
    errorCode: string = "INSUFFICIENT_ROLE"
  ) {
    super(message, 403, errorCode);

    this.name = "AuthorizationError";
  }
}