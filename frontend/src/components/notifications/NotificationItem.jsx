import { UserPlus, Users, Image, Gift, CalendarDays } from "lucide-react";
import { timeAgo } from "../../lib/formatDate";

const META = {
  friend_request: { icon: UserPlus, tint: "bg-circl-purple/15 text-circl-purple" },
  joined_circle: { icon: Users, tint: "bg-circl-blue/15 text-circl-blue" },
  new_memory: { icon: Image, tint: "bg-circl-coral/15 text-circl-coral" },
  upcoming_birthday: { icon: Gift, tint: "bg-circl-orange/15 text-circl-orange" },
  upcoming_event: { icon: CalendarDays, tint: "bg-emerald-500/15 text-emerald-400" },
};

export default function NotificationItem({ notification, onMarkAsRead }) {
  const meta = META[notification.type] ?? META.upcoming_event;
  const Icon = meta.icon;

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-4 transition-colors ${
        notification.read
          ? "border-base-700 bg-base-900"
          : "border-circl-orange/30 bg-base-800"
      }`}
    >
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${meta.tint}`}>
        <Icon size={16} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-ink-50">{notification.message}</p>
        <p className="mt-0.5 text-xs text-ink-500">{timeAgo(notification.createdAt)}</p>
      </div>
      {!notification.read && (
        <button
          onClick={() => onMarkAsRead(notification.id)}
          className="shrink-0 text-xs font-medium text-circl-coral hover:text-circl-orange"
        >
          Mark read
        </button>
      )}
    </div>
  );
}
