import { createContext, useContext, useCallback } from "react";
import { useFetch } from "../hooks/useFetch";
import { notificationsService } from "../services/notificationsService";

const NotificationsContext = createContext(null);

/**
 * Shared so marking a notification read on the Notifications page
 * immediately updates the unread badge in the Sidebar/TopBar too,
 * without a full page reload.
 */
export function NotificationsProvider({ children }) {
  const { data: notifications, status, refetch } = useFetch(
    () => notificationsService.getNotifications(),
    []
  );

  const unreadCount = notifications?.filter((n) => !n.read).length ?? 0;

  const markAsRead = useCallback(
    async (id) => {
      await notificationsService.markAsRead(id);
      refetch();
    },
    [refetch]
  );

  return (
    <NotificationsContext.Provider
      value={{ notifications: notifications ?? [], status, unreadCount, markAsRead, refetch }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("useNotifications must be used within a NotificationsProvider");
  return ctx;
}
