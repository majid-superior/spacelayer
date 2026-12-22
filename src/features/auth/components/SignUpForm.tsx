import { useState, type FormEvent } from "react";
import type { SignUpPayload, ValidationErrors } from "../../../types/auth";
import { useAuth } from "../context/useAuth";
import { validateSignUp } from "../validation/authValidation";

const INITIAL_FORM: SignUpPayload = {
  fullName: "",
  businessName: "",
  email: "",
  password: "",
};

export function SignUpForm() {
  const { signUp, isSubmitting } = useAuth();
  const [values, setValues] = useState<SignUpPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors<SignUpPayload>>({});

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateSignUp(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    await signUp(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="signup-full-name"
          className="block text-xs font-medium text-ink-secondary mb-1"
        >
          Full Name
        </label>
        <input
          id="signup-full-name"
          type="text"
          autoComplete="name"
          value={values.fullName}
          onChange={(e) =>
            setValues((v) => ({ ...v, fullName: e.target.value }))
          }
          aria-invalid={Boolean(errors.fullName)}
          className="w-full rounded-sm border border-border-subtle bg-canvas px-3 py-2 text-sm text-ink-primary"
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-status-danger">{errors.fullName}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="signup-business-name"
          className="block text-xs font-medium text-ink-secondary mb-1"
        >
          Business Name
        </label>
        <input
          id="signup-business-name"
          type="text"
          autoComplete="organization"
          value={values.businessName}
          onChange={(e) =>
            setValues((v) => ({ ...v, businessName: e.target.value }))
          }
          aria-invalid={Boolean(errors.businessName)}
          className="w-full rounded-sm border border-border-subtle bg-canvas px-3 py-2 text-sm text-ink-primary"
        />
        {errors.businessName && (
          <p className="mt-1 text-xs text-status-danger">
            {errors.businessName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="signup-email"
          className="block text-xs font-medium text-ink-secondary mb-1"
        >
          Email
        </label>
        <input
          id="signup-email"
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
          htmlFor="signup-password"
          className="block text-xs font-medium text-ink-secondary mb-1"
        >
          Password
        </label>
        <input
          id="signup-password"
          type="password"
          autoComplete="new-password"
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
        {isSubmitting ? "Creating account..." : "Create Account"}
      </button>
    </form>
  );
}
