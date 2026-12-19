import { useEffect, useMemo, useState } from "react";
import type { ScheduleItem } from "../../services/scheduleApi";
import { useCalendarStore } from "../../stores/calendarStore";
import ReadDialog from "../common/ReadDialog/ReadDialog";
import * as S from "./CalendarSection.styles";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
const monthLabel = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" });

const dateKey = (date: Date) => [
  date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0"),
].join("-");

export default function CalendarSection() {
  const { year, month, schedules, holidays, isLoading, error, fetchMonth } = useCalendarStore();
  const [selected, setSelected] = useState<ScheduleItem | null>(null);
  const now = new Date();
  const today = dateKey(now);
  const monthStart = new Date(year, month - 1, 1);
  const upcoming = useMemo(() => schedules
    .filter((item) => (item.endDate || item.startDate) >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate) || (a.startTime ?? "").localeCompare(b.startTime ?? "")),
  [schedules, today]);

  useEffect(() => { void fetchMonth(); }, [fetchMonth]);

  const days = new Date(year, month, 0).getDate();
  const blanks = monthStart.getDay();
  const cells = Math.ceil((days + blanks) / 7) * 7;
  const moveMonth = (offset: number) => {
    const date = new Date(year, month - 1 + offset, 1);
    void fetchMonth(date.getFullYear(), date.getMonth() + 1);
  };
  const monthSchedules = isLoading || error ? [] : schedules;
  const monthHolidays = isLoading || error ? [] : holidays;

  return (
    <S.Page>
      <S.Heading>
        <h1>동아리 일정</h1>
        <p>월별 일정과 다가오는 활동을 확인하세요.</p>
      </S.Heading>
      <S.Layout>
        <section aria-labelledby="month-title" aria-busy={isLoading}>
          <S.Toolbar>
            <h2 id="month-title" aria-live="polite">{monthLabel.format(monthStart)}</h2>
            <S.Controls>
              <S.Control type="button" disabled={isLoading} onClick={() => void fetchMonth(now.getFullYear(), now.getMonth() + 1)}>오늘</S.Control>
              <S.Control type="button" disabled={isLoading} onClick={() => moveMonth(-1)} aria-label="이전 달">‹</S.Control>
              <S.Control type="button" disabled={isLoading} onClick={() => moveMonth(1)} aria-label="다음 달">›</S.Control>
            </S.Controls>
          </S.Toolbar>
          {isLoading && <S.State role="status">일정을 불러오는 중입니다.</S.State>}
          {error && <S.State role="alert">일정을 불러오지 못했습니다. <S.Control type="button" onClick={() => void fetchMonth()}>다시 시도</S.Control></S.State>}
          <S.Grid>
            {weekdays.map((day) => <S.Weekday key={day}>{day}</S.Weekday>)}
            {Array.from({ length: cells }, (_, index) => {
              const day = index - blanks + 1;
              if (day < 1 || day > days) return <S.Cell key={index} aria-hidden="true" />;
              const date = dateKey(new Date(year, month - 1, day));
              const daySchedules = monthSchedules.filter((item) => item.startDate <= date && date <= (item.endDate || item.startDate));
              const dayHolidays = monthHolidays.filter((item) => item.holidayDate === date);
              return <S.Cell key={date}>
                <S.Day dateTime={date} aria-current={date === today ? "date" : undefined}>{day}</S.Day>
                {dayHolidays.map((holiday) => <S.Holiday key={holiday.holidayName} title={holiday.holidayName}>{holiday.holidayName}</S.Holiday>)}
                {daySchedules.map((item) => <S.DayEvent key={item.id} type="button" title={item.title}
                  $eventColor={/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(item.colorCode) ? item.colorCode : undefined}
                  aria-label={`${day}일 ${item.title}`} onClick={() => setSelected(item)}>{item.title}</S.DayEvent>)}
              </S.Cell>;
            })}
          </S.Grid>
        </section>
        <S.Agenda aria-labelledby="agenda-title">
          <h2 id="agenda-title">이번 달 다가오는 일정</h2>
          {!isLoading && !error && (upcoming.length ? <ul>
            {upcoming.map((item) => <li key={item.id}><S.AgendaButton type="button" onClick={() => setSelected(item)}>
              <time dateTime={item.startDate}>{item.startDate}</time>
              <strong>{item.title}</strong>
              {item.categoryName && <small>{item.categoryName}</small>}
            </S.AgendaButton></li>)}
          </ul> : <S.State>예정된 일정이 없습니다.</S.State>)}
        </S.Agenda>
      </S.Layout>
      {selected && <ReadDialog title={selected.title} onClose={() => setSelected(null)}>
        {selected.categoryName && <p>{selected.categoryName}</p>}
        <p>{selected.startDate}{selected.endDate && selected.endDate !== selected.startDate ? ` ~ ${selected.endDate}` : ""}</p>
        <p>{selected.isAllDay ? "종일" : [selected.startTime, selected.endTime].filter(Boolean).join(" – ")}</p>
        {selected.description && <S.Description>{selected.description}</S.Description>}
      </ReadDialog>}
    </S.Page>
  );
}
