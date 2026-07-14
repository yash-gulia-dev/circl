import Avatar from "../ui/Avatar";
import { formatEventDay } from "../../lib/formatDate";

export default function UpcomingEventItem({ event }) {
  const { month, day } = formatEventDay(event.date);

  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-lg bg-circl-orange/15 text-circl-orange">
        <span className="text-[10px] font-semibold leading-none">{month}</span>
        <span className="text-sm font-bold leading-tight">{day}</span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-50">{event.title}</p>
        <p className="truncate text-xs text-ink-500">{event.relativeLabel}</p>
      </div>

      <div className="flex -space-x-2">
        {event.participants.map((p) => (
          <Avatar key={p.id} src={p.avatarUrl} alt={p.name} size={26} ring />
        ))}
      </div>
    </div>
  );
}
