import { createContext, useContext } from "react";
import { useFetch } from "../hooks/useFetch";
import { profileService } from "../services/profileService";

const UserContext = createContext(null);

/**
 * Current user's profile, fetched once per authenticated session and
 * shared by TopBar (avatar), Dashboard (greeting), Profile, and
 * Settings — instead of each page re-fetching the same /profile call.
 */
export function UserProvider({ children }) {
  const { data: user, status, refetch } = useFetch(
    () => profileService.getProfile(),
    []
  );

  return (
    <UserContext.Provider value={{ user, status, refetch }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
}
