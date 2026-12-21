import { useEffect } from "react";
import { useRecruitStore } from "../../../stores/recruitStore";
import * as S from "./RecruitmentSection.styles";

function useRecruitmentLink() {
  const fetchRecruitments = useRecruitStore((state) => state.fetchRecruitments);
  const active = useRecruitStore((state) => state.activeRecruitment);
  const loading = useRecruitStore((state) => state.isLoadingRecruitments);
  const error = useRecruitStore((state) => state.recruitmentError);

  useEffect(() => {
    void fetchRecruitments();
  }, [fetchRecruitments]);

  if (active) {
    return {
      message: "지금 REVERSE에서 새 부원을 모집하고 있어요.",
      detail: "남서울대 학생이라면 전공에 관계없이 지원할 수 있어요.",
      label: "지원하기",
      to: "/recruit/apply",
    };
  }

  return {
    message: loading || error
      ? "REVERSE에 관심이 있으신가요?"
      : "지금은 모집 기간이 아니에요.",
    detail: "모집 안내에서 지원 방법과 일정을 확인해 주세요.",
    label: "모집 안내 보기",
    to: "/recruit",
  };
}

export default function RecruitmentSection() {
  const { message, detail, label, to } = useRecruitmentLink();

  return (
    <S.Section id="recruitment" aria-labelledby="recruitment-title">
      <h2 id="recruitment-title">REVERSE와 함께해요!</h2>
      <p>
        {message}
        <br />
        {detail}
      </p>
      <S.Action to={to}>
        {label}
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="m7 4 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </S.Action>
    </S.Section>
  );
}
