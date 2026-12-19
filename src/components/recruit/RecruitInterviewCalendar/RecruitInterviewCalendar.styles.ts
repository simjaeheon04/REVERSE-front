import styled from "styled-components";
import { buttonIcon } from "../../../styles/buttonStyles";

type DayVariant = "plain" | "dark" | "light";

const calendarWidth = 260;
const calendarScale = calendarWidth / 360;

const scaled = (value: number) => `${Math.round(value * calendarScale)}px`;

export const CalendarField = styled.div`
  margin-top: 24px;
`;

export const Label = styled.p`
  margin: 0 0 8px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
`;

export const CalendarBox = styled.div`
  width: 100%;
  max-width: ${calendarWidth}px;
  padding: ${scaled(18)} ${scaled(18)} ${scaled(24)};
  border: 1px solid var(--site-border);
  border-radius: ${scaled(14)};
  background: var(--site-surface);
  color: var(--site-text);
`;

export const CalendarHeader = styled.div`
  height: ${scaled(38)};
  display: grid;
  grid-template-columns: ${scaled(36)} 1fr ${scaled(36)};
  align-items: center;
  border: 1px solid var(--site-border);
`;

export const MoveButton = styled.button`
  ${buttonIcon}
`;

export const SelectGroup = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${scaled(10)};
`;

export const Select = styled.select`
  height: ${scaled(32)};
  min-width: ${scaled(96)};
  padding: 0 ${scaled(12)};
  border: 1px solid var(--site-border);
  border-radius: ${scaled(7)};
  background: var(--site-highlight);
  color: var(--site-text);
  font-size: ${scaled(18)};
  line-height: 1;
  outline: none;
`;

export const WeekGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: ${scaled(6)};
  margin-top: ${scaled(24)};
`;

export const WeekLabel = styled.span`
  color: var(--site-text);
  font-size: ${scaled(14)};
  font-weight: 600;
  text-align: center;
`;

export const DayGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: ${scaled(6)};
  margin-top: ${scaled(14)};
`;

export const DayButton = styled.button<{
  $variant: DayVariant;
  $currentMonth: boolean;
}>`
  width: 100%;
  aspect-ratio: 1;
  border: none;
  border-radius: ${scaled(7)};
  background: ${({ $variant }) => {
    if ($variant === "dark") {
      return "var(--site-text)";
    }

    if ($variant === "light") {
      return "var(--site-highlight)";
    }

    return "transparent";
  }};
  color: ${({ $variant, $currentMonth }) => {
    if ($variant === "dark") {
      return "var(--site-background)";
    }

    if ($variant === "light") {
      return "var(--site-text)";
    }

    return $currentMonth ? "var(--site-text)" : "var(--site-muted)";
  }};
  font-size: ${scaled(18)};
  font-weight: 500;
  line-height: 1;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};

  &:disabled {
    pointer-events: none;
  }
`;

export const ErrorMessage = styled.p`
  margin: 8px 0 0;
  color: var(--site-error);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
`;
