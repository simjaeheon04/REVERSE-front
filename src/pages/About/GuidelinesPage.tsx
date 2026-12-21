import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Footer from "../../components/common/footer/Footer";
import { useRegulations } from "../../hooks/useRegulations";
import { dateLabel, getDocuments, parseGuidelines, pdfLink, type Chapter, type Guidelines } from "./guidelines";
import { useGuidelinesNavigation } from "./useGuidelinesNavigation";
import * as A from "./About.styles";
import * as S from "./GuidelinesPage.styles";

function Contents({ toc }: { toc: Chapter[] }) {
  const active = useGuidelinesNavigation(toc);
  const [expanded, setExpanded] = useState(false);
  return (
    <S.Contents aria-label="운영규정 목차">
      <strong>목차</strong>
      <button type="button" aria-controls="guideline-toc" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>
        목차 <span aria-hidden="true">{expanded ? "−" : "+"}</span>
      </button>
      <S.Index id="guideline-toc" $expanded={expanded}>
        {toc.map(({ id, title, articles }) => (
          <li key={id}>
            <a href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={() => setExpanded(false)}>{title}</a>
            {articles.length > 0 && (
              <details>
                <summary aria-label={title + " 조항 보기"} />
                {articles.map((article) => (
                  <a key={article.id} href={"#" + article.id}
                    onClick={() => setExpanded(false)}>{article.title}</a>
                ))}
              </details>
            )}
          </li>
        ))}
      </S.Index>
    </S.Contents>
  );
}

function History({ documents, selected }: { documents: Guidelines[]; selected: Guidelines }) {
  if (documents.length < 2 && !selected.changeSummary && !selected.revisionDate) return null;
  return (
    <S.History>
      <h2>개정 이력</h2>
      <ul>
        {documents.map((doc) => (
          <li key={doc.id}>
            <Link to={"?document=" + doc.id} aria-current={doc.id === selected.id ? "page" : undefined}
              onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}>
              {doc.version ? "Version " + doc.version : doc.title}
              {doc.isCurrent && " (현행)"}
            </Link>
            {dateLabel(doc) && <span>{dateLabel(doc)}</span>}
            {doc.changeSummary && <p>{doc.changeSummary}</p>}
          </li>
        ))}
      </ul>
    </S.History>
  );
}

function DocumentView({ selected, documents }: { selected: Guidelines; documents: Guidelines[] }) {
  const { blocks, toc } = useMemo(() => parseGuidelines(selected.contents), [selected.contents]);
  const pdf = pdfLink(selected);
  return (
    <>
      <A.Intro>
        <div>
          <h1>Club Guidelines</h1>
          <p>{[selected.title, selected.version && "Version " + selected.version, dateLabel(selected),
            !selected.isCurrent && "이전 버전"].filter(Boolean).join(" · ")}</p>
        </div>
        {pdf && (
          <S.Download href={pdf} download target="_blank" rel="noopener noreferrer">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
            </svg>
            PDF 다운로드
          </S.Download>
        )}
      </A.Intro>
      <S.Layout>
        {toc.length > 0 && <Contents toc={toc} />}
        <S.Article aria-label={selected.title}>
          {blocks.map(({ type, text, id }) => {
            if (type === "chapter") return <h2 key={id} id={id} tabIndex={-1}>{text}</h2>;
            if (type === "article") return <h3 key={id} id={id} tabIndex={-1}>{text}</h3>;
            return <p key={id} data-type={type}>{text}</p>;
          })}
          <History documents={documents} selected={selected} />
        </S.Article>
      </S.Layout>
    </>
  );
}

export default function GuidelinesPage() {
  const { regulations, isLoading, hasError } = useRegulations();
  const [params] = useSearchParams();
  const documents = getDocuments(regulations);
  const selected = documents.find((doc) => String(doc.id) === params.get("document")) ?? documents[0];

  return (
    <>
      <A.Page>
        <A.Inner>
          {selected ? (
            <DocumentView key={selected.id} documents={documents} selected={selected} />
          ) : (
            <>
              <A.Intro><h1>Club Guidelines</h1></A.Intro>
              <A.Status role="status">
                {isLoading ? "운영규정을 불러오는 중입니다."
                  : hasError ? "운영규정을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
                    : "등록된 운영규정이 없습니다."}
              </A.Status>
            </>
          )}
        </A.Inner>
      </A.Page>
      <Footer />
    </>
  );
}
