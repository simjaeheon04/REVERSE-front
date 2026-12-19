import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useRecruitStore } from "../../../stores/recruitStore";
import { isRecruitmentOpen, type RecruitmentItem } from "../../../services/recruitApi";
import * as S from "./RecruitHeroSection.styles";

const localDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });
const getDay = (value?: string) => value?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
function getStatus(item: RecruitmentItem, today: string, open: boolean) {
  if (open) return "모집 중";
  const end = getDay(item.applyEndDate);
  const start = getDay(item.applyStartDate);
  if (!item.isActive || (end && end < today)) return "모집 마감";
  if (start && start > today) return "모집 예정";
  if (item.isApplyPeriod === false) return "지원 기간 아님";
  return "모집 상태 확인 필요";
}

export default function RecruitHeroSection() {
  const { recruitments, activeRecruitment, isLoadingRecruitments, recruitmentError, fetchRecruitments } = useRecruitStore();
  useEffect(() => { void fetchRecruitments(); }, [fetchRecruitments]);

  const today = localDate.format(new Date());
  const list = [...recruitments].sort((a, b) =>
    Number(b.id === activeRecruitment?.id) - Number(a.id === activeRecruitment?.id));
  return (
    <S.Section aria-labelledby="recruit-title" aria-busy={isLoadingRecruitments}>
      <S.Heading>
        <h1 id="recruit-title">REVERSE 부원 모집</h1>
        <p>프로그래밍에 관심 있는 남서울대학교 학생이라면 전공에 관계없이 지원할 수 있습니다.</p>
      </S.Heading>
      {isLoadingRecruitments && <S.State role="status">모집 공고를 불러오는 중입니다.</S.State>}
      {recruitmentError && <S.State role="alert">{recruitmentError}</S.State>}
      {!isLoadingRecruitments && !recruitmentError && !list.length && <S.State>등록된 모집 공고가 없습니다.</S.State>}
      {!isLoadingRecruitments && list.length > 0 && <S.List>
        {list.map((entry) => {
          const canApply = entry.id === activeRecruitment?.id;
          const item = canApply && activeRecruitment ? activeRecruitment : entry;
          const open = isRecruitmentOpen(item);
          const start = getDay(item.applyStartDate);
          const end = getDay(item.applyEndDate);
          const remaining = open && end ? Math.round((Date.parse(end) - Date.parse(today)) / 86400000) : -1;
          return <S.Row key={item.id}>
            <div>
              <S.Status $open={open}>{getStatus(item, today, open)}{remaining >= 0 && ` · ${remaining === 0 ? "D-day" : "D-" + remaining}`}</S.Status>
              <h2>{item.title}</h2>
              {(start || end) && <S.When>{start && end ? `${start} ~ ${end}` : end ? `마감 ${end}` : `시작 ${start}`}</S.When>}
              {item.description && <S.Summary>{item.description}</S.Summary>}
            </div>
            {canApply && <S.Apply as={Link} to="/recruit/apply">지원하기 <span aria-hidden="true">↗</span></S.Apply>}
          </S.Row>;
        })}
      </S.List>}
    </S.Section>
  );
}
