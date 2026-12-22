import { createContext } from "react";

export type NotificationVariant = "success" | "error" | "info" | "warning";

export interface NotificationItem {
  id: string;
  variant: NotificationVariant;
  message: string;
}

export interface NotificationContextValue {
  notify: (
    variant: NotificationVariant,
    message: string,
    durationMs?: number,
  ) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
  alert: (message: string) => void;
  dismiss: (id: string) => void;
}

export const NotificationContext =
  createContext<NotificationContextValue | null>(null);
