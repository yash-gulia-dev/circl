import { Users, Image, Flame, CalendarDays, UserPlus } from "lucide-react";
import { useFetch } from "../hooks/useFetch";
import { dashboardService } from "../services/dashboardService";
import { friendsService } from "../services/friendsService";
import { eventsService } from "../services/eventsService";
import { useUser } from "../context/UserContext";
import { useCircles } from "../context/CirclesContext";

import StatCard from "../components/dashboard/StatCard";
import StatCardSkeleton from "../components/dashboard/StatCardSkeleton";
import CircleCard from "../components/dashboard/CircleCard";
import ActivityItem from "../components/dashboard/ActivityItem";
import FriendListItem from "../components/dashboard/FriendListItem";
import UpcomingEventItem from "../components/dashboard/UpcomingEventItem";
import Panel from "../components/ui/Panel";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user } = useUser();
  const { circles, status: circlesStatus } = useCircles();
  const { data: stats, status: statsStatus } = useFetch(
    () => dashboardService.getStats(),
    []
  );
  const { data: activity, status: activityStatus } = useFetch(
    () => dashboardService.getRecentActivity(5),
    []
  );
  const { data: friends, status: friendsStatus } = useFetch(
    () => friendsService.getFriends(),
    []
  );
  const { data: events, status: eventsStatus } = useFetch(
    () => eventsService.getUpcomingEvents(7),
    []
  );

  const STAT_CARDS = stats && [
    {
      icon: Users,
      label: "Your Circles",
      value: stats.circleCount,
      sublabel: "Active circles",
      tint: "linear-gradient(135deg, #e8615f, #b8433f)",
    },
    {
      icon: Image,
      label: "Total Memories",
      value: stats.memoryCount,
      sublabel: "Shared moments",
      tint: "linear-gradient(135deg, #f2a5a0, #e8615f)",
    },
    {
      icon: Flame,
      label: "Current Streak",
      value: stats.currentStreak,
      sublabel: "Days together 🔥",
      tint: "linear-gradient(135deg, #f0994d, #e8615f)",
    },
    {
      icon: CalendarDays,
      label: "Upcoming Events",
      value: stats.upcomingEventCount,
      sublabel: "Next 7 days",
      tint: "linear-gradient(135deg, #f0994d, #d9822f)",
    },
  ];

  return (
    <div className="mx-auto max-w-[1400px]">
      {/* Greeting */}
      <div className="mb-6">
        {user ? (
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {getGreeting()}, {user.firstName}! 👋
          </h1>
        ) : (
          <Skeleton className="h-8 w-64" />
        )}
        <p className="mt-1 text-sm text-ink-400">Cherish every moment, together.</p>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsStatus === "loading" &&
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)}
        {statsStatus === "success" &&
          STAT_CARDS.map((card) => <StatCard key={card.label} {...card} />)}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
        {/* Main column */}
        <div className="min-w-0 space-y-6">
          <Panel title="Your Circles" viewAllHref="/circles">
            {circlesStatus === "loading" && (
              <div className="flex gap-4 overflow-hidden pt-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Skeleton key={i} className="h-48 w-64 shrink-0 rounded-2xl" />
                ))}
              </div>
            )}
            {circlesStatus === "success" && circles.length > 0 && (
              <div className="-mx-1 flex gap-4 overflow-x-auto px-1 pb-1 pt-3">
                {circles.map((circle) => (
                  <CircleCard key={circle.id} circle={circle} />
                ))}
              </div>
            )}
            {circlesStatus === "success" && circles.length === 0 && (
              <EmptyState
                icon={Users}
                title="No circles yet"
                description="Create your first circle to start sharing memories with the people who matter."
                action={
                  <Button as="a" href="/circles/new" size="sm" className="mt-2">
                    Create a circle
                  </Button>
                }
              />
            )}
          </Panel>

          <Panel title="Recent Activity" viewAllHref="/activity">
            {activityStatus === "loading" && (
              <div className="space-y-3 pt-3">
                {Array.from({ length: 4 }).map((_, i) => (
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
                description="Check in, share a memory, or plan an event to see it show up here."
              />
            )}
          </Panel>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <Panel title="Friends" viewAllHref="/friends">
            {friendsStatus === "loading" && (
              <div className="space-y-3 pt-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-9 w-full" />
                ))}
              </div>
            )}
            {friendsStatus === "success" && friends.length > 0 && (
              <div className="divide-y divide-base-700/60">
                {friends.map((friend) => (
                  <FriendListItem key={friend.id} friend={friend} />
                ))}
              </div>
            )}
            {friendsStatus === "success" && friends.length === 0 && (
              <EmptyState
                icon={UserPlus}
                title="No friends yet"
                description="Find friends to invite them into your circles."
              />
            )}
            <Button
              as="a"
              href="/friends/find"
              variant="secondary"
              size="sm"
              className="mt-3 w-full"
            >
              <UserPlus size={15} />
              Find Friends
            </Button>
          </Panel>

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
    </div>
  );
}
