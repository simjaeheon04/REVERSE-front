import type { TermsResponse } from "../../services/termsApi";

export type Guidelines = TermsResponse & {
  effectiveDate?: string;
  revisionDate?: string;
  changeSummary?: string;
  pdfUrl?: string;
};

export type Heading = { id: string; title: string };
export type Chapter = Heading & { articles: Heading[] };
type Block = { type: "chapter" | "article" | "item" | "text"; text: string; id: string };

export function parseGuidelines(contents: string) {
  const chapters: Chapter[] = [];
  const articles: Heading[] = [];
  const blocks: Block[] = contents.split(/\r\n?|\n/).map((text, index) => {
    const title = text.trim();
    const id = "guideline-" + index;
    if (/^(제\s*\d+\s*장|부\s*칙(?:\s|$|<|\())/.test(title)) {
      chapters.push({ title, id, articles: [] });
      return { type: "chapter", text, id };
    }
    if (/^제\s*\d+\s*조(?:의\d+)?(?:\s*[(（]|$|\s+)/.test(title)) {
      const article = { title, id };
      articles.push(article);
      chapters.at(-1)?.articles.push(article);
      return { type: "article", text, id };
    }
    const item = /^([①-⑳]|\d+[.)]|[가-하]\.)/.test(title);
    return { type: item ? "item" : "text", text, id };
  });

  const toc = chapters.length ? chapters : articles.map((entry) => ({ ...entry, articles: [] }));
  return { blocks, toc };
}

export function dateLabel(term: Guidelines) {
  if (term.revisionDate) return "개정 " + term.revisionDate;
  if (term.effectiveDate) return "시행 " + term.effectiveDate;
  return term.contents.match(/\[\s*((?:시행|개정)\s*\d{4}[^\]\r\n]*?)\s*\]/)?.[1];
}

export function pdfLink(term: Guidelines) {
  const url = term.pdfUrl?.trim();
  return url && /^(https?:\/\/|\/(?!\/))/i.test(url) ? url : undefined;
}

export function getDocuments(regulations: Guidelines[]) {
  return regulations.filter((term) => /운영규정|동아리규정|회칙|회규/.test(term.title.replace(/\s/g, "")))
    .sort((a, b) => Number(b.isCurrent) - Number(a.isCurrent)
      || (b.version || "").localeCompare(a.version || "", "ko", { numeric: true }));
}
