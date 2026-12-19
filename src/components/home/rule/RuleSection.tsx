import { useState } from "react";
import { useRegulations } from "../../../hooks/useRegulations";
import type { TermsResponse } from "../../../services/termsApi";
import RegulationModal from "./RegulationModal";
import * as S from "./RuleSection.styles";

export default function RuleSection() {
  const { regulations, isLoading, hasError } = useRegulations();
  const [selectedTerm, setSelectedTerm] = useState<TermsResponse | null>(null);
  return (
    <S.Section id="regulations" aria-labelledby="regulations-title">
      <S.Inner>
        <S.Header>
          <S.Title id="regulations-title">Club Guidelines</S.Title>
          <S.Subtitle>
            REVERSE의 동아리 운영규정과 활동 안내를 확인하세요.
          </S.Subtitle>
        </S.Header>
        {isLoading || hasError || regulations.length === 0 ? (
          <S.StateMessage role="status">
            {isLoading ? "규정 정보를 불러오는 중입니다."
              : hasError ? "규정 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
                : "등록된 운영규정이 없습니다."}
          </S.StateMessage>
        ) : (
          <S.RuleList>
            {regulations.map((term) => (
              <S.RuleItem key={term.id}>
                <S.RuleSummary
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelectedTerm(term)}
                >
                  <S.DocumentIcon aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
                      <path d="M14 3v5h5M8 12h8M8 16h6" />
                    </svg>
                  </S.DocumentIcon>
                  <S.DocumentInfo>
                    <S.DocumentTitle>{term.title || "동아리 운영규정"}</S.DocumentTitle>
                    {term.version && <S.DocumentVersion>버전 {term.version}</S.DocumentVersion>}
                  </S.DocumentInfo>
                  <S.ExpandIcon aria-hidden="true" />
                </S.RuleSummary>
              </S.RuleItem>
            ))}
          </S.RuleList>
        )}
      </S.Inner>
      {selectedTerm && (
        <RegulationModal term={selectedTerm} onClose={() => setSelectedTerm(null)} />
      )}
    </S.Section>
  );
}
