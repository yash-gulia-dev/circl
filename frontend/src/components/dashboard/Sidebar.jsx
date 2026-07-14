import { NavLink } from "react-router-dom";
import { LayoutDashboard, Bell, User, Settings, Plus } from "lucide-react";
import Logo from "../ui/Logo";
import CircleNavItem from "./CircleNavItem";
import Skeleton from "../ui/Skeleton";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, key: "dashboard" },
  { to: "/notifications", label: "Notifications", icon: Bell, key: "notifications" },
  { to: "/profile", label: "Profile", icon: User, key: "profile" },
  { to: "/settings", label: "Settings", icon: Settings, key: "settings" },
];

/**
 * Persistent, never-collapsing desktop sidebar. Circles + notification
 * count are passed in from AppLayout, which owns the data fetching.
 *
 * `variant="mobile"` renders the same content always-visible (used
 * inside the mobile drawer), instead of the default `hidden lg:flex`.
 */
export default function Sidebar({ circles, circlesStatus, unreadNotifications, variant = "desktop" }) {
  const rootClasses =
    variant === "mobile"
      ? "flex h-full w-72 shrink-0 flex-col border-r border-base-700 bg-base-900 px-4 py-6"
      : "hidden h-screen w-64 shrink-0 flex-col border-r border-base-700 bg-base-900 px-4 py-6 lg:flex";

  return (
    <aside className={rootClasses}>
      <div className="px-2">
        <Logo />
      </div>

      <nav className="mt-8 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, key }) => (
          <NavLink
            key={key}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-base-800 text-white"
                  : "text-ink-200 hover:bg-base-800 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            <span className="flex-1">{label}</span>
            {key === "notifications" && unreadNotifications > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-circl-coral px-1.5 text-xs font-semibold text-white">
                {unreadNotifications}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <p className="mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-ink-500">
        My Circles
      </p>

      <div className="mt-2 flex-1 space-y-1 overflow-y-auto">
        {circlesStatus === "loading" &&
          Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-full" />
          ))}
        {circlesStatus === "success" &&
          circles.map((circle) => (
            <CircleNavItem key={circle.id} circle={circle} />
          ))}
      </div>

      <NavLink
        to="/circles/new"
        className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-circl-orange transition-colors hover:bg-base-800"
      >
        <Plus size={18} />
        Create New Circle
      </NavLink>
    </aside>
  );
}
