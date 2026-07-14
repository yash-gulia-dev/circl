import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, MessageCircle, Image, Calendar } from "lucide-react";

const SUBLINKS = [
  { key: "chat", label: "Chat", icon: MessageCircle },
  { key: "memories", label: "Memories", icon: Image },
  { key: "calendar", label: "Calendar", icon: Calendar },
];

/**
 * One circle entry in the sidebar. Expands to reveal
 * Chat / Memories / Calendar sub-links for that circle.
 */
export default function CircleNavItem({ circle }) {
  const location = useLocation();
  const isOnThisCircle = location.pathname.startsWith(`/circles/${circle.id}`);
  const [open, setOpen] = useState(isOnThisCircle);

  return (
    <div>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-ink-200 transition-colors hover:bg-base-800 hover:text-white"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-base-700 text-base">
          {circle.emoji}
        </span>
        <span className="flex-1 truncate text-left">{circle.name}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-ink-500 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="ml-4 mt-1 space-y-0.5 border-l border-base-700 pl-4">
          {SUBLINKS.map(({ key, label, icon: Icon }) => (
            <NavLink
              key={key}
              to={`/circles/${circle.id}/${key}`}
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-base-800 text-white"
                    : "text-ink-400 hover:bg-base-800 hover:text-ink-200"
                }`
              }
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}
