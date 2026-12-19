import { useEffect, useState } from "react";
import { getOfficerList, type OfficerResponse } from "../services/officerApi";

export function useExecutiveTeams() {
  const [officers, setOfficers] = useState<OfficerResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void getOfficerList()
      .then((data) => {
        if (!cancelled) setOfficers(Array.isArray(data) ? data : []);
      })
      .catch((error: unknown) => {
        console.error("[home/officers] load failed", error);
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const visibleOfficers = officers
    .filter((officer) => officer.isVisible)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return { officers: visibleOfficers, isLoading, hasError };
}
