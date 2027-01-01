import { GoogleApiError } from "./GoogleApiError";

export class GoogleAuthenticationError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "GoogleAuthenticationError";
  }
}

export const isGoogleAuthenticationError = (error: Error) =>
  (error instanceof GoogleApiError && error.status === 401) ||
  error instanceof GoogleAuthenticationError ||
  error.name === "GoogleAuthenticationError" ||
  error.name === "GoogleAuthenticationRequiredError";
