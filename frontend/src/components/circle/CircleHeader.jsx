import { Flame, Image, Users } from "lucide-react";
import Avatar from "../ui/Avatar";

export default function CircleHeader({ circle }) {
  return (
    <div className="rounded-2xl border border-base-700 bg-base-900 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-base-800 text-2xl">
            {circle.emoji}
          </span>
          <div>
            <h1 className="font-display text-2xl font-bold text-white">{circle.name}</h1>
            <p className="mt-1 max-w-md text-sm text-ink-400">{circle.description}</p>
            <div className="mt-2 flex items-center gap-2 text-xs text-ink-500">
              <span>Owned by</span>
              <Avatar src={circle.owner?.avatarUrl} alt={circle.owner?.name} size={18} />
              <span className="font-medium text-ink-200">{circle.owner?.name}</span>
            </div>
          </div>
        </div>

        <div className="flex -space-x-2">
          {circle.members?.slice(0, 5).map((m) => (
            <Avatar key={m.id} src={m.avatarUrl} alt={m.name} size={32} ring />
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-base-700 pt-5">
        <div className="flex items-center gap-2 text-sm">
          <Users size={16} className="text-circl-purple" />
          <span className="text-ink-200">{circle.memberCount ?? circle.members?.length}</span>
          <span className="text-ink-500">members</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Flame size={16} className="text-circl-orange" />
          <span className="text-ink-200">{circle.streak}</span>
          <span className="text-ink-500">day streak</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Image size={16} className="text-circl-coral" />
          <span className="text-ink-200">{circle.memoryCount ?? 0}</span>
          <span className="text-ink-500">memories</span>
        </div>
      </div>
    </div>
  );
}
