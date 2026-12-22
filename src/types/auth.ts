export interface User {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
}

export interface SignUpPayload {
  fullName: string;
  businessName: string;
  email: string;
  password: string;
}

export interface SignInPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  accessToken?: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;
