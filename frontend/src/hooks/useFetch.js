import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Generic data-fetching hook used across pages.
 * Wraps any service call with loading / error / data state so
 * pages consistently render skeleton -> content -> empty/error.
 *
 * const { data: circles, status, error, refetch } = useFetch(
 *   () => circlesService.getCircles(),
 *   []
 * );
 */
export function useFetch(fetcher, deps = []) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | success | error
  const [error, setError] = useState(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const load = useCallback(() => {
    let cancelled = false;
    setStatus("loading");
    setError(null);

    fetcherRef
      .current()
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => load(), [load]);

  return { data, status, error, refetch: load };
}
