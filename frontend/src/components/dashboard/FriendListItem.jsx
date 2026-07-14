import Avatar from "../ui/Avatar";

const STATUS_LABEL = { online: "Online", away: "Away", offline: "Offline" };

export default function FriendListItem({ friend }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Avatar src={friend.avatarUrl} alt={friend.name} size={36} status={friend.status} />
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-ink-50">{friend.name}</p>
        <p className="text-xs text-ink-500">{STATUS_LABEL[friend.status]}</p>
      </div>
    </div>
  );
}
