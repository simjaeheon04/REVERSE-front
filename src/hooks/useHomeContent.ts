import { useEffect, useState } from "react";
import { getClubIntroList, type ClubIntroResponse } from "../services/clubIntroApi";
import { getProjectList, getProjects, type ClubProject, type ProjectListItem } from "../services/projectAPI";

export function useHomeContent() {
  const [clubIntros, setClubIntros] = useState<ClubIntroResponse[]>([]);
  const [projects, setProjects] = useState<ClubProject[]>([]);
  const [showcase, setShowcase] = useState<ProjectListItem[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void getClubIntroList()
      .then((data) => {
        if (!cancelled) setClubIntros(Array.isArray(data) ? data : []);
      })
      .catch((error: unknown) => console.error("[home/banner] load failed", error));

    void Promise.allSettled([getProjects({ size: 3 }), getProjectList()])
      .then(([published, activities]) => {
        if (cancelled) return;
        if (published.status === "fulfilled") setShowcase(published.value.content);
        if (activities.status === "fulfilled" && Array.isArray(activities.value)) {
          setProjects(activities.value);
        }
        setProjectsError(activities.status === "rejected" || published.status === "rejected");
      })
      .finally(() => {
        if (!cancelled) setProjectsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { clubIntros, showcase, projects, projectsLoading, projectsError };
}
