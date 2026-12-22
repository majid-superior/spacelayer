import { Link } from "react-router-dom";
import logo from "../../../assets/logo.png";
import { SignInForm } from "../components/SignInForm";

export function SignInPage() {
  return (
    <main
      data-testid="signin-page"
      className="min-h-screen bg-canvas text-ink-primary flex items-center justify-center px-4"
    >
      <section className="w-full max-w-md rounded-md border border-border-subtle bg-surface p-6">
        <Link to="/" className="mb-5 flex items-center gap-3">
          <img
            src={logo}
            alt=""
            className="h-9 w-9 object-contain"
            aria-hidden="true"
          />
          <span className="font-display text-xl font-bold tracking-tight text-brand-primary">
            SpaceLayer
          </span>
        </Link>
        <h1 className="mb-6 font-display text-2xl font-bold text-ink-primary">
          Sign In
        </h1>
        <SignInForm />
        <p className="mt-4 text-center text-xs text-ink-secondary">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-brand-primary hover:text-brand-primary-hover"
          >
            Sign Up
          </Link>
        </p>
      </section>
    </main>
  );
}
