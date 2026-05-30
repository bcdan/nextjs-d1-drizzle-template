export class PublicError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PublicError";
  }
}

export class AuthenticationError extends PublicError {
  constructor() {
    super("You must be logged in to view this content");
    this.name = "AuthenticationError";
  }
}

export class LoginError extends PublicError {
  constructor() {
    super("Invalid username or password");
    this.name = "LoginError";
  }
}

export class UsernameInUseError extends PublicError {
  constructor() {
    super("Username is already taken");
    this.name = "UsernameInUseError";
  }
}
