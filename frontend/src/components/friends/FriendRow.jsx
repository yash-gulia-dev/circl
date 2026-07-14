import { UserMinus } from "lucide-react";
import Avatar from "../ui/Avatar";

const STATUS_LABEL = { online: "Online", away: "Away", offline: "Offline" };

export default function FriendRow({ friend, onRemove }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-base-700 bg-base-900 p-3">
      <Avatar src={friend.avatarUrl} alt={friend.name} size={40} status={friend.status} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-50">{friend.name}</p>
        <p className="text-xs text-ink-500">{STATUS_LABEL[friend.status]}</p>
      </div>
      <button
        onClick={() => onRemove(friend.id)}
        className="rounded-lg p-2 text-ink-500 hover:bg-base-800 hover:text-circl-coral"
        aria-label={`Remove ${friend.name}`}
        title="Remove friend"
      >
        <UserMinus size={16} />
      </button>
    </div>
  );
}
