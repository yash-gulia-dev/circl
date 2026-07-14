import { useState } from "react";
import { useParams } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import { circlesService } from "../services/circlesService";
import { dashboardService } from "../services/dashboardService";
import CircleHeader from "../components/circle/CircleHeader";
import QuickActions from "../components/circle/QuickActions";
import ActivityItem from "../components/dashboard/ActivityItem";
import UpcomingEventItem from "../components/dashboard/UpcomingEventItem";
import CheckInModal from "../components/checkin/CheckInModal";
import Panel from "../components/ui/Panel";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

export default function CirclePage() {
  const { circleId } = useParams();
  const [checkInOpen, setCheckInOpen] = useState(false);

  const { data: circle, status } = useFetch(
    () => circlesService.getCircleById(circleId),
    [circleId]
  );
  const { data: activity, status: activityStatus, refetch: refetchActivity } = useFetch(
    () => dashboardService.getCircleActivity(circleId, 10),
    [circleId]
  );

  if (status === "loading") {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    );
  }

  if (status === "success" && !circle) {
    return (
      <EmptyState
        title="Circle not found"
        description="It may have been removed, or you may not be a member."
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <CircleHeader circle={circle} />
      <QuickActions circleId={circleId} onCheckIn={() => setCheckInOpen(true)} />

      <Panel title="Recent Activity">
        {activityStatus === "loading" && (
          <div className="space-y-3 pt-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}
        {activityStatus === "success" && activity.length > 0 && (
          <div className="divide-y divide-base-700/60">
            {activity.map((item) => (
              <ActivityItem key={item.id} activity={item} />
            ))}
          </div>
        )}
        {activityStatus === "success" && activity.length === 0 && (
          <EmptyState
            title="No activity yet"
            description="Chat, share a memory, or check in to get things going."
          />
        )}
      </Panel>

      <Panel title="Upcoming Event">
        {circle.upcomingEvent ? (
          <UpcomingEventItem event={circle.upcomingEvent} />
        ) : (
          <EmptyState
            icon={CalendarDays}
            title="Nothing scheduled"
            description="Plan a get-together and it'll show up here."
          />
        )}
      </Panel>

      <CheckInModal
        open={checkInOpen}
        onClose={() => setCheckInOpen(false)}
        onSuccess={refetchActivity}
      />
    </div>
  );
}
