import styled from "styled-components";
import { buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.main`
  width: min(100%, var(--site-shell));
  margin-inline: auto;
  padding: clamp(36px, 6vw, 72px) var(--site-gutter);
  line-height: 1.55;
`;
export const Heading = styled.header`
  margin-bottom: var(--site-space-8);
  h1 { font-size: var(--site-title); letter-spacing: -.04em; }
  p { color: var(--site-muted); margin-top: var(--site-space-2); }
`;
export const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(200px, 260px);
  gap: var(--site-space-8);
  @media (max-width: 850px) { grid-template-columns: minmax(0, 1fr); }
`;
export const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--site-space-2);
  margin-bottom: var(--site-space-4);
  h2 { font-size: clamp(18px, 3vw, 24px); }
`;
export const Controls = styled.div`display: flex; gap: var(--site-space-1);`;
export const Control = styled.button`
  ${buttonSecondary}
  min-width: 32px;
  &:hover:not(:disabled) { background: var(--site-surface); }
`;
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  border-left: 1px solid var(--site-border);
  border-top: 1px solid var(--site-border);
  background: var(--site-panel);
`;
export const Weekday = styled.span`
  padding: 8px 0;
  border-right: 1px solid var(--site-border);
  border-bottom: 1px solid var(--site-border);
  background: var(--site-surface);
  color: var(--site-muted);
  font-size: 12px;
  text-align: center;
`;
export const Cell = styled.div`
  min-height: clamp(64px, 10vw, 106px);
  padding: clamp(2px, .8vw, 8px);
  border-right: 1px solid var(--site-border);
  border-bottom: 1px solid var(--site-border);
  &[aria-hidden=true] { background: var(--site-surface); }
`;
export const Day = styled.time`
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  font-size: 12px;
  &[aria-current=date] { background: var(--site-accent); color: var(--site-panel); font-weight: 700; }
`;
export const Holiday = styled.p`
  margin-block: 4px;
  color: var(--site-error);
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
export const DayEvent = styled.button<{ $eventColor?: string }>`
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: 0;
  border-inline-start: 2px solid ${({ $eventColor }) => $eventColor || "var(--site-cyan)"};
  border-radius: 3px;
  background: var(--site-success-surface);
  color: var(--site-text);
  font-size: 11px;
  text-align: left;
  cursor: pointer;
  &:hover { background: var(--site-highlight); }
`;
export const Agenda = styled.aside`
  border-left: 1px solid var(--site-border);
  padding-left: var(--site-space-6);
  h2 { font-size: 16px; margin-bottom: var(--site-space-4); }
  ul { list-style: none; }
  @media (max-width: 850px) { border-left: 0; padding-left: 0; }
`;
export const AgendaButton = styled.button`
  display: grid;
  width: 100%;
  padding: 12px 0;
  border: 0;
  border-bottom: 1px solid var(--site-border);
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
  &:hover { color: var(--site-accent); }
  time, small { color: var(--site-muted); font-size: 12px; }
`;
export const State = styled.p`
  padding-block: var(--site-space-2);
  color: var(--site-muted);
  font-size: 13px;
`;
export const Description = styled.p`margin-top: var(--site-space-4); white-space: pre-wrap;`;
