import { createContext } from "react";
import type { SignInPayload, SignUpPayload, User } from "../../../types/auth";

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isSubmitting: boolean;
  signUp: (payload: SignUpPayload) => Promise<boolean>;
  signIn: (payload: SignInPayload) => Promise<boolean>;
  signOff: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
