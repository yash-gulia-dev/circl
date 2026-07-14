import { Bell } from "lucide-react";
import { useNotifications } from "../context/NotificationsContext";
import NotificationItem from "../components/notifications/NotificationItem";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

export default function NotificationsPage() {
  const { notifications, status, unreadCount, markAsRead, refetch } = useNotifications();

  async function handleMarkAllAsRead() {
    await Promise.all(notifications.filter((n) => !n.read).map((n) => markAsRead(n.id)));
    refetch();
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Notifications</h1>
          <p className="mt-1 text-sm text-ink-400">
            {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={handleMarkAllAsRead}>
            Mark all as read
          </Button>
        )}
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </div>
      )}

      {status === "success" && notifications.length === 0 && (
        <EmptyState icon={Bell} title="No notifications" description="Nothing to see here yet." />
      )}

      {status === "success" && notifications.length > 0 && (
        <div className="space-y-3">
          {notifications.map((n) => (
            <NotificationItem key={n.id} notification={n} onMarkAsRead={markAsRead} />
          ))}
        </div>
      )}
    </div>
  );
}
