import { useEffect, useState } from "react";
import { getMyPageActivities, type MyActivityItem, type MyActivityTab } from "../services/myPageActivityApi";

type ActivityState =
  | { status: "loading"; items: MyActivityItem[] }
  | { status: "success"; items: MyActivityItem[] }
  | { status: "error"; items: MyActivityItem[] };

export function useMyPageActivities(tab: MyActivityTab, userId: string | null) {
  const [result, setResult] = useState<{ key: string; state: ActivityState } | null>(null);
  const [revision, setRevision] = useState(0);
  const key = JSON.stringify([tab, userId, revision]);
  const state: ActivityState = result?.key === key ? result.state : { status: "loading", items: [] };

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    void getMyPageActivities(tab, userId)
      .then((items) => { if (!cancelled) setResult({ key, state: { status: "success", items } }); })
      .catch(() => { if (!cancelled) setResult({ key, state: { status: "error", items: [] } }); });
    return () => { cancelled = true; };
  }, [tab, userId, key]);

  return { ...state, reload: () => setRevision((value) => value + 1) };
}
