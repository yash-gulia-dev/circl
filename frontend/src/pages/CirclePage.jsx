import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import { circlesService } from "../services/circlesService";
import { dashboardService } from "../services/dashboardService";
import CircleHeader from "../components/circle/CircleHeader";
import QuickActions from "../components/circle/QuickActions";
import ActivityItem from "../components/dashboard/ActivityItem";
import UpcomingEventItem from "../components/dashboard/UpcomingEventItem";
import { eventsService } from "../services/eventsService";
import CheckInModal from "../components/checkin/CheckInModal";
import Panel from "../components/ui/Panel";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";
import Button from "../components/ui/Button";
import { friendsService } from "../services/friendsService";

export default function CirclePage() {
  const { circleId } = useParams();
  const [checkInOpen, setCheckInOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const { data: events, status: eventsStatus } = useFetch(
    () => eventsService.getUpcomingEvents(7),
    []
  );
  const {
  data: friends = [],
  status: friendsStatus,
} = useFetch(
  () => friendsService.getFriends(),
  []
);
  const { data: circle, status } = useFetch(
    () => circlesService.getCircleById(circleId),
    [circleId]
  );
const availableFriends = (friends ?? []).filter(
  (friend) =>
    !(circle?.members ?? []).some(
      (member) => member.id === friend.id
    )
);


  useEffect(() => {
  if (circle) {
    console.log(JSON.stringify(circle, null, 2));
  }
}, [circle]);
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
  <div className="mx-auto max-w-7xl space-y-6">
    <CircleHeader circle={circle} />

    <div className="grid gap-6 lg:grid-cols-3">

      {/* Left Column */}
      <div className="space-y-6 lg:col-span-2">

        <QuickActions
          circleId={circleId}
          onCheckIn={() => setCheckInOpen(true)}
        />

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

      </div>

      {/* Right Column */}
      <div className="space-y-6">

<Panel title={`Members (${circle?.members?.length ?? 0})`}>
  <div className="space-y-3">
    {(circle?.members ?? []).map((member) => (
      <div
        key={member.id}
        className="flex items-center justify-between rounded-xl border border-base-700 p-3"
      >
        <div className="flex items-center gap-5">
          <img
            src={member.avatarUrl}
            alt={member.name}
            className="h-10 w-10 rounded-full object-cover"
          />

<div className="flex items-center gap-2">
  <p className="font-medium">{member.name}</p>

  {member.role === "owner" && (
    <span className="rounded-full bg-primary/10 px-10 py-0.5 text-xs font-medium text-primary">
      👑 Owner
    </span>
  )}
</div>
        </div>
      </div>
    ))}
  </div>
  <div className="mt-4 border-t border-base-700 pt-4">
  <p className="mb-3 text-sm font-medium">Add Member</p>

  {friendsStatus === "loading" && (
    <p className="text-sm text-base-400">Loading friends...</p>
  )}

  {availableFriends.map((friend) => (
    <Button
      key={friend.id}
      className="mb-2 w-full"
      onClick={async () => {
        await circlesService.addMember(circle.id, friend.id);
        window.location.reload(); // quick refresh for now
      }}
    >
      {friend.name}
    </Button>
  ))}

  {availableFriends.length === 0 && (
    <p className="text-sm text-base-400">
      All your friends are already members.
    </p>
  )}
</div>
</Panel>

<Button
  className="mt-4 w-full"
  onClick={() => setInviteOpen(true)}
>
  + Invite Friend
</Button>

                 <Panel title="Upcoming Events" viewAllHref="/calendar">
                   {eventsStatus === "loading" && (
                     <div className="space-y-3 pt-3">
                       {Array.from({ length: 3 }).map((_, i) => (
                         <Skeleton key={i} className="h-11 w-full" />
                       ))}
                     </div>
                   )}
                   {eventsStatus === "success" && events.length > 0 && (
                     <div className="divide-y divide-base-700/60">
                       {events.map((event) => (
                         <UpcomingEventItem key={event.id} event={event} />
                       ))}
                     </div>
                   )}
                   {eventsStatus === "success" && events.length === 0 && (
                     <EmptyState
                       icon={CalendarDays}
                       title="Nothing coming up"
                       description="Birthdays, anniversaries, and events will appear here."
                     />
                   )}
                   <Button
                     as="a"
                     href="/calendar"
                     variant="secondary"
                     size="sm"
                     className="mt-3 w-full"
                   >
                     <CalendarDays size={15} />
                     View Calendar
                   </Button>
                 </Panel>

      </div>

    </div>

<CheckInModal
  open={checkInOpen}
  onClose={() => setCheckInOpen(false)}
  onSuccess={refetchActivity}
  circleId={circleId}
/>
  </div>
);
}
