import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import FeaturesPage from "./pages/FeaturesPage";
import ForGroupsPage from "./pages/ForGroupsPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import NotFoundPage from "./pages/NotFoundPage";

import AppLayout from "./layouts/AppLayout";
import DashboardPage from "./pages/DashboardPage";
import CirclesIndexPage from "./pages/CirclesIndexPage";
import CreateCirclePage from "./pages/CreateCirclePage";
import CirclePage from "./pages/CirclePage";
import ChatPage from "./pages/ChatPage";
import MemoriesPage from "./pages/MemoriesPage";
import CalendarPage from "./pages/CalendarPage";
import ActivityPage from "./pages/ActivityPage";
import FriendsPage from "./pages/FriendsPage";
import FindFriendsPage from "./pages/FindFriendsPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import ProtectedRoute from "./components/protectedRoutes";

export default function App() {
  return (
    <Routes>
      {/* Marketing site */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/features" element={<FeaturesPage />} />
      <Route path="/for-groups" element={<ForGroupsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Authenticated app */}
      <Route element={ <ProtectedRoute> <AppLayout /> </ProtectedRoute> }>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/activity" element={<ActivityPage />} />
        <Route path="/calendar" element={<CalendarPage />} />

        <Route path="/circles" element={<CirclesIndexPage />} />
        <Route path="/circles/new" element={<CreateCirclePage />} />
        <Route path="/circles/:circleId" element={<CirclePage />} />
        <Route path="/circles/:circleId/chat" element={<ChatPage />} />
        <Route path="/circles/:circleId/memories" element={<MemoriesPage />} />
        <Route path="/circles/:circleId/calendar" element={<CalendarPage />} />

        <Route path="/friends" element={<FriendsPage />} />
        <Route path="/friends/find" element={<FindFriendsPage />} />

        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
