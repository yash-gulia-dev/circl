import { CheckCircle2, Image, UserPlus, Gift, CalendarPlus } from "lucide-react";
import Avatar from "../ui/Avatar";
import { timeAgo } from "../../lib/formatDate";

const TYPE_META = {
  checkin: { icon: CheckCircle2, tint: "bg-emerald-500/20 text-emerald-400" },
  memory: { icon: Image, tint: "bg-circl-coral/20 text-circl-coral" },
  joined_circle: { icon: UserPlus, tint: "bg-circl-purple/20 text-circl-purple" },
  birthday_reminder: { icon: Gift, tint: "bg-circl-orange/20 text-circl-orange" },
  event_created: { icon: CalendarPlus, tint: "bg-circl-blue/20 text-circl-blue" },
};

const VERB = {
  checkin: "checked in",
  memory: "uploaded a memory",
  joined_circle: "joined the circle",
  birthday_reminder: "has a birthday coming up",
  event_created: "created an event",
};

export default function ActivityItem({ activity }) {
  const meta = TYPE_META[activity.type] ?? TYPE_META.checkin;
  const Icon = meta.icon;

  return (
    <div className="flex items-center gap-3 py-3">
      <div className="relative shrink-0">
        <Avatar src={activity.actor.avatarUrl} alt={activity.actor.name} size={40} />
        <span
          className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-base-900 ${meta.tint}`}
        >
          <Icon size={11} />
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-ink-50">
          <span className="font-semibold">{activity.actor.name}</span>{" "}
          <span className="text-ink-400">{VERB[activity.type]}</span>
        </p>
        <p className="truncate text-xs text-ink-500">{activity.message}</p>
      </div>

      {activity.thumbnailUrl && (
        <img
          src={activity.thumbnailUrl}
          alt=""
          className="h-10 w-10 shrink-0 rounded-lg object-cover"
        />
      )}

      <span className="shrink-0 text-xs text-ink-500">{timeAgo(activity.createdAt)}</span>
    </div>
  );
}
