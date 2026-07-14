import { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import TopBar from "../components/dashboard/TopBar";
import { UserProvider, useUser } from "../context/UserContext";
import { CirclesProvider, useCircles } from "../context/CirclesContext";
import { NotificationsProvider, useNotifications } from "../context/NotificationsContext";

function AppShell() {
  const { user } = useUser();
  const { circles, status: circlesStatus } = useCircles();
  const { unreadCount } = useNotifications();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMobileNavOpen(false), [location.pathname]);

  return (
    <div className="flex h-screen bg-base-950">
      <Sidebar
        circles={circles}
        circlesStatus={circlesStatus}
        unreadNotifications={unreadCount}
      />

      {/* Mobile drawer — desktop sidebar never collapses, but small
          screens need a way to reach nav without permanent real estate. */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative h-full w-72">
            <Sidebar
              circles={circles}
              circlesStatus={circlesStatus}
              unreadNotifications={unreadCount}
              variant="mobile"
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar
          user={user}
          unreadNotifications={unreadCount}
          onMenuClick={() => setMobileNavOpen(true)}
        />
        <main className="flex-1 overflow-y-auto px-4 py-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/**
 * Shell for every authenticated screen: sidebar (desktop) + top bar.
 * Circle list, current user, and notifications are fetched once via
 * context providers here and shared by every page underneath.
 */
export default function AppLayout() {
  return (
    <UserProvider>
      <CirclesProvider>
        <NotificationsProvider>
          <AppShell />
        </NotificationsProvider>
      </CirclesProvider>
    </UserProvider>
  );
}
