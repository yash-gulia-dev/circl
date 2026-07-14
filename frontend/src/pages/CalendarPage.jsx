import { useParams } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import { eventsService } from "../services/eventsService";
import { circlesService } from "../services/circlesService";
import CalendarEventRow from "../components/calendar/CalendarEventRow";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

/**
 * Serves both /calendar (everything upcoming) and
 * /circles/:circleId/calendar (same list, scoped title) — once the
 * backend tags events with circleId, this can filter accordingly.
 */
export default function CalendarPage() {
  const { circleId } = useParams();
  const { data: circle } = useFetch(
    () => (circleId ? circlesService.getCircleById(circleId) : Promise.resolve(null)),
    [circleId]
  );
  const { data: events, status } = useFetch(() => eventsService.getUpcomingEvents(30), []);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-white">
          {circle ? `${circle.emoji} ${circle.name} Calendar` : "Calendar"}
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Birthdays, anniversaries, and events, all in one place.
        </p>
      </div>

      {status === "loading" && (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-[72px] w-full rounded-xl" />
          ))}
        </div>
      )}

      {status === "success" && events.length === 0 && (
        <EmptyState
          icon={CalendarDays}
          title="Nothing on the calendar"
          description="Birthdays and anniversaries you add in Settings will show up here automatically."
        />
      )}

      {status === "success" && events.length > 0 && (
        <div className="space-y-3">
          {events.map((event) => (
            <CalendarEventRow key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
