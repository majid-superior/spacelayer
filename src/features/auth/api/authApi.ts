import { httpRequest } from "../../../lib/http";
import type {
  AuthResponse,
  SignInPayload,
  SignUpPayload,
} from "../../../types/auth";

export const authApi = {
  signUp(payload: SignUpPayload): Promise<AuthResponse> {
    return httpRequest<AuthResponse>("/auth/sign-up", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  signIn(payload: SignInPayload): Promise<AuthResponse> {
    return httpRequest<AuthResponse>("/auth/sign-in", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },

  async signOut(): Promise<void> {
    try {
      await httpRequest<void>("/auth/sign-out", { method: "POST" });
    } catch {
      // Proceed with local cleanup even if server session already expired
    }
  },
};
