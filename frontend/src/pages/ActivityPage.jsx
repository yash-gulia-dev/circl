import { useFetch } from "../hooks/useFetch";
import { dashboardService } from "../services/dashboardService";
import ActivityItem from "../components/dashboard/ActivityItem";
import Panel from "../components/ui/Panel";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

export default function ActivityPage() {
  const { data: activity, status } = useFetch(
    () => dashboardService.getRecentActivity(50),
    []
  );

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-bold text-white">Recent Activity</h1>
      <p className="mt-1 text-sm text-ink-400">Everything happening across your circles.</p>

      <Panel className="mt-6" title="">
        {status === "loading" && (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        )}
        {status === "success" && activity.length === 0 && (
          <EmptyState title="No activity yet" description="It'll show up here as your circles come to life." />
        )}
        {status === "success" && activity.length > 0 && (
          <div className="divide-y divide-base-700/60">
            {activity.map((item) => (
              <ActivityItem key={item.id} activity={item} />
            ))}
          </div>
        )}
      </Panel>
    </div>
  );
}
