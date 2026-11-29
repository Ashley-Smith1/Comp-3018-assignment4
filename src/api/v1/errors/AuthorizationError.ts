import { AppError } from "./AppError";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export class AuthorizationError extends AppError {
  constructor(
    message: string = "Access denied",
    errorCode: string = "INSUFFICIENT_ROLE"
  ) {
    super(message, HTTP_STATUS.FORBIDDEN, errorCode);

    this.name = "AuthorizationError";
  }
}