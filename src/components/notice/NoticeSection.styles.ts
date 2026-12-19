import styled from "styled-components";
import { buttonQuiet } from "../../styles/buttonStyles";

export const Page = styled.section`
  width: min(calc(100% - 2 * var(--site-gutter)), 980px);
  min-height: 65svh;
  margin-inline: auto;
  padding-block: clamp(34px, 5vw, 66px) 76px;
  line-height: 1.6;
`;
export const Filters = styled.div`
  display: flex;
  margin-top: clamp(24px, 3.5vw, 40px);
  flex-wrap: wrap;
  gap: var(--site-space-2);
  border-bottom: 1px solid var(--site-border);
`;
export const Filter = styled.button`
  min-height: 46px;
  padding: 0 6px 10px;
  font-size: 15px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  color: var(--site-muted);
  cursor: pointer;
  &[aria-pressed=true] { border-color: var(--site-sky); color: var(--site-text); font-weight: 650; }
`;
export const List = styled.ul`
  list-style: none;
  &:has(> li:only-child > p) { padding-block: 48px; text-align: center; }
`;
export const Row = styled.button`
  display: grid;
  grid-template-columns: 114px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 10px;
  width: 100%;
  padding: 22px 8px;
  border: 0;
  border-bottom: 1px solid var(--site-border);
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
  time { color: var(--site-muted); font-size: 12px; font-variant-numeric: tabular-nums; }
  &:hover { background: var(--site-surface); }
  @media (max-width: 540px) {
    grid-template-columns: minmax(0, 1fr) auto;
    time { grid-column: 1 / -1; }
  }
`;
export const Meta = styled.span`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  color: var(--site-muted);
  strong { color: var(--site-accent); }
`;
export const Title = styled.strong`
  display: block;
  line-height: 1.5;
  font-size: 17px;
  overflow-wrap: anywhere;
`;
export const State = styled.p`
  padding-block: 16px;
  color: var(--site-muted);
`;
export const Pagination = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--site-space-1);
  margin-top: var(--site-space-6);
`;
export const Control = styled.button`
  ${buttonQuiet}
  min-width: var(--site-control);
  &[aria-current=page] { border-color: var(--site-border); background: var(--site-surface); }
`;
export const Content = styled.p`
  margin-top: var(--site-space-6);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;
export const Images = styled.div`
  display: grid;
  gap: var(--site-space-4);
  img { width: 100%; height: auto; margin-top: var(--site-space-4); }
`;
