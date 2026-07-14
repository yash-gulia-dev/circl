import { Link } from "react-router-dom";
import { MessageCircle, Image, Calendar, Smile } from "lucide-react";

export default function QuickActions({ circleId, onCheckIn }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Link
        to={`/circles/${circleId}/chat`}
        className="flex flex-col items-center gap-2 rounded-xl border border-base-700 bg-base-900 py-4 text-sm text-ink-200 transition-colors hover:bg-base-800 hover:text-white"
      >
        <MessageCircle size={20} className="text-circl-blue" />
        Chat
      </Link>
      <Link
        to={`/circles/${circleId}/memories`}
        className="flex flex-col items-center gap-2 rounded-xl border border-base-700 bg-base-900 py-4 text-sm text-ink-200 transition-colors hover:bg-base-800 hover:text-white"
      >
        <Image size={20} className="text-circl-coral" />
        Memories
      </Link>
      <Link
        to={`/circles/${circleId}/calendar`}
        className="flex flex-col items-center gap-2 rounded-xl border border-base-700 bg-base-900 py-4 text-sm text-ink-200 transition-colors hover:bg-base-800 hover:text-white"
      >
        <Calendar size={20} className="text-circl-orange" />
        Calendar
      </Link>
      <button
        onClick={onCheckIn}
        className="flex flex-col items-center gap-2 rounded-xl border border-base-700 bg-base-900 py-4 text-sm text-ink-200 transition-colors hover:bg-base-800 hover:text-white"
      >
        <Smile size={20} className="text-emerald-400" />
        Check In
      </button>
    </div>
  );
}
