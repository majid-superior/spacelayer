import type {
  SignInPayload,
  SignUpPayload,
  ValidationErrors,
} from "../../../types/auth";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignUp(
  values: SignUpPayload,
): ValidationErrors<SignUpPayload> {
  const errors: ValidationErrors<SignUpPayload> = {};
  const fullName = values.fullName.trim();
  const businessName = values.businessName.trim();
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = "Full name is required.";
  } else if (fullName.length < 2) {
    errors.fullName = "Full name must be at least 2 characters.";
  }

  if (!businessName) {
    errors.businessName = "Business name is required.";
  } else if (businessName.length < 2) {
    errors.businessName = "Business name must be at least 2 characters.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  } else if (!/[A-Za-z]/.test(values.password) || !/\d/.test(values.password)) {
    errors.password =
      "Password must include at least one letter and one number.";
  }

  return errors;
}

export function validateSignIn(
  values: SignInPayload,
): ValidationErrors<SignInPayload> {
  const errors: ValidationErrors<SignInPayload> = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}
