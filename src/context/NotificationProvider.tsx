import {
  useCallback,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  NotificationContext,
  type NotificationContextValue,
  type NotificationItem,
  type NotificationVariant,
} from "./NotificationContext";

const VARIANT_STYLES: Record<NotificationVariant, string> = {
  success: "border-status-success/50 bg-surface text-ink-primary",
  error: "border-status-danger/50 bg-surface text-ink-primary",
  info: "border-brand-primary/50 bg-surface text-ink-primary",
  warning: "border-status-warning/50 bg-surface text-ink-primary",
};

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (variant: NotificationVariant, message: string, durationMs = 4500) => {
      const id = crypto.randomUUID();
      setItems((prev) => [...prev, { id, variant, message }]);

      const timer = window.setTimeout(() => dismiss(id), durationMs);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  const value: NotificationContextValue = {
    notify,
    success: (message) => notify("success", message),
    error: (message) => notify("error", message, 6000),
    info: (message) => notify("info", message),
    alert: (message) => notify("warning", message, 6000),
    dismiss,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}

      <div
        aria-live="polite"
        aria-atomic="false"
        className="fixed bottom-4 right-4 z-(--z-hud) flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
      >
        {items.map((item) => (
          <div
            key={item.id}
            role={
              item.variant === "error" || item.variant === "warning"
                ? "alert"
                : "status"
            }
            className={`flex items-start justify-between gap-3 rounded-sm border p-3.5 text-sm shadow-lg ${VARIANT_STYLES[item.variant]}`}
          >
            <span>{item.message}</span>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="Dismiss notification"
              className="text-xs text-ink-muted hover:text-ink-primary cursor-pointer"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

