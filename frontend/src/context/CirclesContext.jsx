import { createContext, useContext } from "react";
import { useFetch } from "../hooks/useFetch";
import { circlesService } from "../services/circlesService";

const CirclesContext = createContext(null);

/**
 * The circle list is needed by the Sidebar, Dashboard, the full
 * Circles index, and the Create Circle flow (to refresh after
 * creating one) — shared here so they all read the same fetch and
 * `refetch()` keeps them all in sync after a mutation.
 */
export function CirclesProvider({ children }) {
  const { data: circles, status, refetch } = useFetch(
    () => circlesService.getCircles(),
    []
  );

  return (
    <CirclesContext.Provider value={{ circles: circles ?? [], status, refetch }}>
      {children}
    </CirclesContext.Provider>
  );
}

export function useCircles() {
  const ctx = useContext(CirclesContext);
  if (!ctx) throw new Error("useCircles must be used within a CirclesProvider");
  return ctx;
}
