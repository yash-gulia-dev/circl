import { Link } from "react-router-dom";
import { MoreHorizontal, Flame } from "lucide-react";

export default function CircleCard({ circle }) {
  return (
    <Link
      to={`/circles/${circle.id}`}
      className="group relative flex w-64 shrink-0 flex-col overflow-hidden rounded-2xl border border-base-700 bg-base-900 shadow-card transition-transform hover:-translate-y-0.5"
    >
      <div className="relative h-28 w-full overflow-hidden">
        <img
          src={circle.coverUrl}
          alt=""
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-900/80 to-transparent" />
        <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-base-900/80 text-lg backdrop-blur">
          {circle.emoji}
        </span>
        <button
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-base-900/70 text-ink-200 hover:text-white"
          aria-label="Circle options"
          onClick={(e) => e.preventDefault()}
        >
          <MoreHorizontal size={16} />
        </button>
      </div>

      <div className="space-y-1 p-4">
        <p className="font-semibold text-white">{circle.name}</p>
        <p className="text-xs text-ink-400">{circle.memberCount} members</p>
        <p className="flex items-center gap-1 text-xs text-circl-orange">
          <Flame size={13} className="fill-circl-orange" />
          {circle.streak} day streak
        </p>
      </div>
    </Link>
  );
}
