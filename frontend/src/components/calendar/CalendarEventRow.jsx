import Avatar from "../ui/Avatar";
import EventTypeBadge from "./EventTypeBadge";
import { formatEventDay } from "../../lib/formatDate";

export default function CalendarEventRow({ event }) {
  const { month, day } = formatEventDay(event.date);

  return (
    <div className="flex items-center gap-4 rounded-xl border border-base-700 bg-base-900 p-4">
      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-base-800 text-circl-orange">
        <span className="text-[10px] font-semibold leading-none">{month}</span>
        <span className="text-base font-bold leading-tight">{day}</span>
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-white">{event.title}</p>
        <p className="text-xs text-ink-500">{event.relativeLabel}</p>
      </div>

      <EventTypeBadge type={event.type} />

      {event.participants?.length > 0 && (
        <div className="hidden -space-x-2 sm:flex">
          {event.participants.map((p) => (
            <Avatar key={p.id} src={p.avatarUrl} alt={p.name} size={28} ring />
          ))}
        </div>
      )}
    </div>
  );
}
