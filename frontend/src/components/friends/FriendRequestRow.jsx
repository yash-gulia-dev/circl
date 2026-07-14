import Avatar from "../ui/Avatar";
import Button from "../ui/Button";

export default function FriendRequestRow({ request, onAccept, onDecline }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-base-700 bg-base-900 p-3">
      <Avatar src={request.sender.avatarUrl} alt={request.sender.name} size={40} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-50">{request.sender.name}</p>
        <p className="text-xs text-ink-500">wants to be friends</p>
      </div>
      <div className="flex gap-2">
        <Button size="sm" onClick={() => onAccept(request.id)}>
          Accept
        </Button>
        <Button size="sm" variant="secondary" onClick={() => onDecline(request.id)}>
          Decline
        </Button>
      </div>
    </div>
  );
}
