import { useState } from "react";
import { UserPlus, Check } from "lucide-react";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";

export default function SearchResultRow({ user, onSendRequest }) {
  const [sent, setSent] = useState(false);

  async function handleClick() {
    await onSendRequest(user.id);
    setSent(true);
  }

  return (
    <div className="flex items-center gap-3 rounded-xl border border-base-700 bg-base-900 p-3">
      <Avatar src={user.avatarUrl} alt={user.name} size={40} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-ink-50">{user.name}</p>
      </div>
      <Button size="sm" variant={sent ? "secondary" : "primary"} disabled={sent} onClick={handleClick}>
        {sent ? <Check size={15} /> : <UserPlus size={15} />}
        {sent ? "Sent" : "Add Friend"}
      </Button>
    </div>
  );
}
