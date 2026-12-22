import { useState, type FormEvent } from "react";
import type { SignInPayload, ValidationErrors } from "../../../types/auth";
import { useAuth } from "../context/useAuth";
import { validateSignIn } from "../validation/authValidation";

const INITIAL_FORM: SignInPayload = { email: "", password: "" };

export function SignInForm() {
  const { signIn, isSubmitting } = useAuth();
  const [values, setValues] = useState<SignInPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors<SignInPayload>>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateSignIn(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await signIn(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="signin-email"
          className="block text-xs font-medium text-ink-secondary mb-1"
        >
          Email
        </label>
        <input
          id="signin-email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          aria-invalid={Boolean(errors.email)}
          className="w-full rounded-sm border border-border-subtle bg-canvas px-3 py-2 text-sm text-ink-primary"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-status-danger">{errors.email}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="signin-password"
          className="block text-xs font-medium text-ink-secondary mb-1"
        >
          Password
        </label>
        <input
          id="signin-password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={(e) =>
            setValues((v) => ({ ...v, password: e.target.value }))
          }
          aria-invalid={Boolean(errors.password)}
          className="w-full rounded-sm border border-border-subtle bg-canvas px-3 py-2 text-sm text-ink-primary"
        />
        {errors.password && (
          <p className="mt-1 text-xs text-status-danger">{errors.password}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-sm bg-brand-primary hover:bg-brand-primary-hover disabled:opacity-60 text-canvas py-2.5 text-sm font-semibold transition-colors cursor-pointer"
      >
        {isSubmitting ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
