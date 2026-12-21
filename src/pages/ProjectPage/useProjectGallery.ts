import { useCallback, useEffect, useState } from "react";
import type { ShowcaseProject } from "../../hooks/useHomeContent";
import { getProjects } from "../../services/projectAPI";

const PAGE_SIZE = 12;

type Catalog = {
  pages: Record<number, ShowcaseProject[]>;
  count: number;
  pageSize: number;
};

export function wrap(position: number, count: number) {
  return ((position % count) + count) % count;
}

export function useProjectGallery(keyword: string) {
  const [catalog, setCatalog] = useState<Catalog>();
  const [cursor, setCursor] = useState(0);
  const [failed, setFailed] = useState(false);
  const count = catalog?.count ?? 0;
  const pageSize = catalog?.pageSize ?? PAGE_SIZE;
  const current = count ? wrap(cursor, count) : 0;
  const radius = count >= 5 ? 2 : count > 1 ? 1 : 0;
  const buffer = count > 1 ? radius + 1 : 0;

  // Keep one extra card at either end so entering cards can animate from offstage.
  const slots = [];
  let missingPage = catalog ? undefined : 0;
  for (let offset = -buffer; count && offset <= buffer; offset++) {
    const index = wrap(cursor + offset, count);
    const page = Math.floor(index / pageSize);
    const project = catalog?.pages[page]?.[index % pageSize];
    if (!catalog?.pages[page] && (offset === 0 || missingPage === undefined)) missingPage = page;
    if (!project) continue;
    slots.push({ project, offset, key: cursor + offset });
  }

  useEffect(() => {
    if (missingPage === undefined || failed) return;
    let cancelled = false;
    async function load(page: number) {
      const result = await getProjects({
        keyword, page, size: PAGE_SIZE, sort: "projectId,desc",
      });
      if (cancelled) return;
      if (import.meta.env.DEV && page === 0 && !keyword &&
          !result.totalElements && !result.content.length) {
        const { previewProjects } = await import("../../components/home/project/ProjectData");
        if (!cancelled) {
          setCatalog({ pages: { 0: previewProjects }, count: previewProjects.length,
            pageSize: PAGE_SIZE });
        }
        return;
      }
      setCatalog((previous) => ({
        pages: { ...previous?.pages, [page]: result.content },
        count: result.totalElements || result.content.length,
        pageSize: result.pageSize || PAGE_SIZE,
      }));
    }
    void load(missingPage).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [keyword, missingPage, failed]);

  const move = useCallback((step: number) => {
    if (count > 1) setCursor((value) => value + step);
  }, [count]);

  return {
    current, count, radius, slots, failed,
    loading: !catalog || missingPage !== undefined,
    move, retry: () => setFailed(false),
  };
}
