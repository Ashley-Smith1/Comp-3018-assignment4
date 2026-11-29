import { AppError } from "./AppError";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export class AuthenticationError extends AppError {
  constructor(
    message: string = "Authentication required",
    errorCode: string = "TOKEN_NOT_FOUND"
  ) {
    super(message, HTTP_STATUS.UNAUTHORIZED, errorCode);

    this.name = "AuthenticationError";
  }
}