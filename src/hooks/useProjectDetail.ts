import { useEffect, useState } from "react";
import { getProjectDetail, type ProjectContent } from "../services/projectAPI";

type DetailState =
  | { status: "loading" | "failed" }
  | { status: "ready"; project: ProjectContent };

export function useProjectDetail(projectId: string): DetailState {
  const [result, setResult] = useState<{ id: string; state: DetailState }>();
  useEffect(() => {
    let cancelled = false;
    void getProjectDetail(projectId).then(
      (project) => {
        if (!cancelled) setResult({ id: projectId, state: { status: "ready", project } });
      },
      () => {
        if (!cancelled) setResult({ id: projectId, state: { status: "failed" } });
      },
    );
    return () => { cancelled = true; };
  }, [projectId]);
  return result?.id === projectId ? result.state : { status: "loading" };
}
