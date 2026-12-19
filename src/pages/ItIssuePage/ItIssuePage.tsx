import { useEffect, useState } from "react";
import Footer from "../../components/common/footer/Footer";
import { getItIssues, type ItIssue } from "../../services/itIssueApi";
import * as S from "./ItIssuePage.styles";

function getSource(value: string) {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}

function Story({ issue, featured }: { issue: ItIssue; featured: boolean }) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const source = getSource(issue.sourceUrl);
  const showImage = !!issue.imageUrl && failedImage !== issue.imageUrl;
  return (
    <S.Story $featured={featured}>
      {showImage && <S.Image src={issue.imageUrl} alt="" loading="lazy" onError={() => setFailedImage(issue.imageUrl)} />}
      <div>
        {source && <S.Source>{source.hostname.replace(/^www\./, "")}</S.Source>}
        <S.StoryTitle>{source ? <a href={source.href} target="_blank" rel="noopener noreferrer">
          {issue.title} <span aria-label="새 탭">↗</span>
        </a> : issue.title}</S.StoryTitle>
      </div>
    </S.Story>
  );
}

export default function ItIssuePage() {
  const [issues, setIssues] = useState<ItIssue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    const loadIssues = async () => {
      try {
        setIsLoading(true);
        setErrorMessage("");
        const result = await getItIssues();
        if (!cancelled) setIssues(result);
      } catch {
        if (cancelled) return;
        setIssues([]);
        setErrorMessage("IT 이슈를 불러오는 데 실패했습니다. 다시 시도해 주세요.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void loadIssues();

    const refreshTimer = window.setInterval(() => {
      void loadIssues();
    }, 24 * 60 * 60 * 1000);

    return () => { cancelled = true; window.clearInterval(refreshTimer); };
  }, []);

  return (
    <>
      <S.Page>
        <S.Heading>
          <h1>IT 이슈</h1>
          <p>개발과 기술 소식을 모아봅니다.</p>
        </S.Heading>
        {issues.length ? <>
          <Story key={issues[0].id} issue={issues[0]} featured />
          {issues.length > 1 && <S.Feed aria-label="더 많은 기술 소식">
            {issues.slice(1).map((issue) => <Story key={issue.id} issue={issue} featured={false} />)}
          </S.Feed>}
        </> : <S.State role={errorMessage ? "alert" : "status"}>
          {isLoading ? "최신 이슈를 불러오는 중입니다." : errorMessage || "등록된 이슈가 없습니다."}
        </S.State>}
      </S.Page>
      <Footer />
    </>
  );
}
