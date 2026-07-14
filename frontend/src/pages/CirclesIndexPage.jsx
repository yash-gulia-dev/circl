import { Link } from "react-router-dom";
import { Plus, Users } from "lucide-react";
import { useCircles } from "../context/CirclesContext";
import CircleCard from "../components/dashboard/CircleCard";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";
import EmptyState from "../components/ui/EmptyState";

export default function CirclesIndexPage() {
  const { circles, status } = useCircles();

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">Your Circles</h1>
          <p className="mt-1 text-sm text-ink-400">Every circle you're part of.</p>
        </div>
        <Button as={Link} to="/circles/new" size="sm">
          <Plus size={16} />
          Create New Circle
        </Button>
      </div>

      {status === "loading" && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-48 w-full rounded-2xl" />
          ))}
        </div>
      )}

      {status === "success" && circles.length === 0 && (
        <EmptyState
          icon={Users}
          title="No circles yet"
          description="Create your first circle to start sharing memories."
          action={
            <Button as={Link} to="/circles/new" size="sm" className="mt-2">
              Create a Circle
            </Button>
          }
        />
      )}

      {status === "success" && circles.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {circles.map((circle) => (
            <CircleCard key={circle.id} circle={circle} />
          ))}
        </div>
      )}
    </div>
  );
}
