import { Link } from "react-router-dom";
import { Users, CircleDot, Image, Settings } from "lucide-react";
import { useUser } from "../context/UserContext";
import Avatar from "../components/ui/Avatar";
import Button from "../components/ui/Button";
import Skeleton from "../components/ui/Skeleton";

function formatMemberSince(iso) {
  return new Date(iso).toLocaleDateString(undefined, { month: "long", year: "numeric" });
}

export default function ProfilePage() {
  const { user, status } = useUser();

  if (status === "loading" || !user) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    );
  }

  const stats = [
    { label: "Friends", value: user.stats?.friendCount ?? 0, icon: Users },
    { label: "Circles", value: user.stats?.circleCount ?? 0, icon: CircleDot },
    { label: "Memories", value: user.stats?.memoryCount ?? 0, icon: Image },
  ];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-col items-center rounded-2xl border border-base-700 bg-base-900 p-8 text-center">
        <Avatar src={user.avatarUrl} alt={user.name} size={88} ring />
        <h1 className="mt-4 font-display text-2xl font-bold text-white">{user.name}</h1>
        {user.bio && <p className="mt-1 max-w-sm text-sm text-ink-400">{user.bio}</p>}
        <p className="mt-2 text-xs text-ink-500">
          Member since {formatMemberSince(user.memberSince)}
        </p>
        <Button as={Link} to="/settings" variant="secondary" size="sm" className="mt-5">
          <Settings size={15} />
          Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 rounded-2xl border border-base-700 bg-base-900 p-5"
          >
            <Icon size={20} className="text-circl-orange" />
            <p className="font-display text-xl font-bold text-white">{value}</p>
            <p className="text-xs text-ink-400">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
