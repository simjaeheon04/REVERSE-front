import { useEffect, useState } from "react";
import { getTermsList, type TermsResponse } from "../services/termsApi";

export function useRegulations() {
  const [terms, setTerms] = useState<TermsResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  useEffect(() => {
    let cancelled = false;
    void getTermsList()
      .then((data) => {
        if (!cancelled) setTerms(Array.isArray(data) ? data : []);
      })
      .catch((error: unknown) => {
        console.error("[home/regulations] load failed", error);
        if (!cancelled) setHasError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const regulations = [...terms]
    .filter((term) => !term.title.includes("개인정보 처리방침"))
    .sort((a, b) => a.sortOrder - b.sortOrder);
  return { regulations, isLoading, hasError };
}
