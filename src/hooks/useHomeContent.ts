import { useEffect, useState } from "react";
import { getClubIntroList, type ClubIntroResponse } from "../services/clubIntroApi";
import { getProjects, type ProjectListItem } from "../services/projectAPI";

const PROJECT_LIMIT = 6;

export type ShowcaseProject = Pick<ProjectListItem, "projectName" | "photoUrl" | "description" | "goal"> & {
  projectId: number | null;
  platform?: "APP" | "WEB";
  makers?: string[];
};

export function useHomeContent() {
  const [clubIntros, setClubIntros] = useState<ClubIntroResponse[]>([]);
  const [showcase, setShowcase] = useState<ShowcaseProject[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void getClubIntroList()
      .then((data) => {
        if (!cancelled) setClubIntros(Array.isArray(data) ? data : []);
      })
      .catch((error: unknown) => console.error("[home/banner] load failed", error));

    void getProjects({ status: "CLOSED", size: PROJECT_LIMIT, sort: "projectId,desc" })
      .then(async ({ content }) => {
        if (cancelled) return;
        if (import.meta.env.DEV && content.length === 0) {
          const { previewProjects } = await import("../components/home/project/ProjectData");
          if (!cancelled) setShowcase(previewProjects.slice(0, PROJECT_LIMIT));
          return;
        }
        setShowcase(content.slice(0, PROJECT_LIMIT));
      })
      .catch(() => {
        if (!cancelled) setProjectsError(true);
      })
      .finally(() => {
        if (!cancelled) setProjectsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { clubIntros, showcase, projectsLoading, projectsError };
}
