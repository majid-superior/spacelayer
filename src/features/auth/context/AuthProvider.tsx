import {
  useCallback,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../../../context/useNotification";
import {
  clearAllClientAuthState,
  readStoredSession,
  writeStoredSession,
} from "../../../lib/storage";
import type { SignInPayload, SignUpPayload, User } from "../../../types/auth";
import { authApi } from "../api/authApi";
import { AuthContext, type AuthContextValue } from "./AuthContext";

function parseUserFromStorage(): User | null {
  const raw = readStoredSession();
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as { user?: User };
    return parsed.user ?? null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const notify = useNotification();
  const routerNavigate = useNavigate();
  const [user, setUser] = useState<User | null>(() => parseUserFromStorage());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const signUp = useCallback(
    async (payload: SignUpPayload) => {
      setIsSubmitting(true);
      try {
        const res = await authApi.signUp({
          fullName: payload.fullName.trim(),
          businessName: payload.businessName.trim(),
          email: payload.email.trim().toLowerCase(),
          password: payload.password,
        });
        setUser(res.user);
        writeStoredSession(JSON.stringify({ user: res.user }));
        notify.success("Account created. Redirecting to dashboard...");
        routerNavigate("/dashboard");
        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Sign-up failed.";
        notify.error(message);
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [routerNavigate, notify],
  );

  const signIn = useCallback(
    async (payload: SignInPayload) => {
      setIsSubmitting(true);
      try {
        const res = await authApi.signIn({
          email: payload.email.trim().toLowerCase(),
          password: payload.password,
        });
        setUser(res.user);
        writeStoredSession(JSON.stringify({ user: res.user }));
        notify.success("Signed in successfully.");
        routerNavigate("/dashboard");
        return true;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Sign-in failed.";
        notify.error(message);
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [routerNavigate, notify],
  );

  const signOff = useCallback(async () => {
    setIsSubmitting(true);
    try {
      await authApi.signOut();
      clearAllClientAuthState();
      setUser(null);
      notify.info("You have been signed off and your session was cleared.");
      routerNavigate("/signin");
    } finally {
      setIsSubmitting(false);
    }
  }, [routerNavigate, notify]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isSubmitting,
      signUp,
      signIn,
      signOff,
    }),
    [user, isSubmitting, signUp, signIn, signOff],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
