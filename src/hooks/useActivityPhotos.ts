import { useEffect, useState } from "react";
import { getProjectList, type ClubProject } from "../services/projectAPI";

export function useActivityPhotos() {
  const [projects, setProjects] = useState<ClubProject[]>([]);

  useEffect(() => {
    let cancelled = false;
    void getProjectList()
      .then((items) => {
        if (!cancelled && Array.isArray(items)) setProjects(items);
      })
      .catch(() => {
        // The local recruitment photos remain available when the request fails.
      });
    return () => { cancelled = true; };
  }, []);

  return (name: RegExp) =>
    projects.find((project) => name.test(project.projectName))?.thumbnailUrl?.trim();
}
