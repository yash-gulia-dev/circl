import Skeleton from "../ui/Skeleton";

export default function StatCardSkeleton() {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-base-700 bg-base-900 p-5">
      <Skeleton className="h-12 w-12 rounded-xl" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-6 w-12" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}
