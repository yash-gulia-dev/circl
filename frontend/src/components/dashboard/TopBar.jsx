import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, Bell, ChevronDown } from "lucide-react";
import Avatar from "../ui/Avatar";

/**
 * Top bar shared by every authenticated page.
 * `onMenuClick` opens the mobile nav drawer (sidebar is desktop-only).
 */
export default function TopBar({ user, unreadNotifications = 0, onMenuClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="flex items-center gap-4 border-b border-base-700 bg-base-950/80 px-4 py-4 backdrop-blur lg:px-8">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-ink-200 hover:bg-base-800 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <div className="relative hidden flex-1 max-w-md sm:block">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-500"
        />
        <input
          type="search"
          placeholder="Search..."
          className="w-full rounded-xl border border-base-700 bg-base-900 py-2.5 pl-9 pr-3 text-sm text-ink-50 placeholder:text-ink-500 focus:border-circl-orange"
        />
      </div>

      <div className="flex flex-1 items-center justify-end gap-4">
        <Link
          to="/notifications"
          className="relative rounded-full p-2 text-ink-200 hover:bg-base-800"
          aria-label="Notifications"
        >
          <Bell size={20} />
          {unreadNotifications > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-circl-coral px-1 text-[10px] font-semibold text-white">
              {unreadNotifications}
            </span>
          )}
        </Link>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-base-800"
          >
            <Avatar src={user?.avatarUrl} alt={user?.name} size={34} />
            <ChevronDown size={16} className="text-ink-400" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-xl border border-base-700 bg-base-800 py-1 shadow-card">
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-ink-200 hover:bg-base-700 hover:text-white"
              >
                View Profile
              </Link>
              <Link
                to="/settings"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-ink-200 hover:bg-base-700 hover:text-white"
              >
                Settings
              </Link>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/");
                }}
                className="block w-full px-4 py-2 text-left text-sm text-circl-coral hover:bg-base-700"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
