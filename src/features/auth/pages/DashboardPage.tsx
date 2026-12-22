import { useAuth } from "../context/useAuth";

export function DashboardPage() {
  const { user, signOff, isSubmitting } = useAuth();

  return (
    <section className="mx-auto w-full max-w-(--container-max) space-y-6">
      <div className="flex items-center justify-between border-b border-border-subtle pb-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink-primary">
            Dashboard
          </h1>
          <p className="text-xs text-ink-secondary">
            {user ? `${user.fullName} · ${user.businessName}` : "Workspace"}
          </p>
        </div>

        <button
          type="button"
          disabled={isSubmitting}
          onClick={signOff}
          className="rounded-sm border border-status-danger/50 bg-surface hover:bg-elevated px-4 py-2 text-xs font-semibold text-status-danger cursor-pointer"
        >
          {isSubmitting ? "Signing off..." : "Sign Off"}
        </button>
      </div>

      {/* Intentionally empty placeholder for future dashboard widgets */}
      <div className="min-h-64 rounded-md border border-dashed border-border-subtle bg-surface/40" />
    </section>
  );
}
