import styled from "styled-components";
import { buttonPrimary } from "../../../styles/buttonStyles";

export const Section = styled.section`
  width: min(100%, var(--site-shell));
  margin-inline: auto;
  padding: clamp(36px, 6vw, 72px) var(--site-gutter);
  line-height: 1.6;
`;
export const Heading = styled.header`
  margin-bottom: var(--site-space-8);
  h1 { font-size: var(--site-title); letter-spacing: -.04em; }
  p { color: var(--site-muted); margin-top: var(--site-space-2); }
`;
export const List = styled.ul`
  list-style: none;
  border-top: 1px solid var(--site-border);
`;
export const Row = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding-block: var(--site-space-6);
  border-bottom: 1px solid var(--site-border);
  h2 { margin-top: 5px; font-size: clamp(19px, 3vw, 25px); line-height: 1.45; overflow-wrap: anywhere; }
  @media (max-width: 600px) { flex-direction: column; align-items: start; gap: 12px; }
`;
export const Status = styled.p<{ $open: boolean }>`
  color: ${({ $open }) => $open ? "var(--site-accent)" : "var(--site-muted)"};
  font-size: 13px;
  font-weight: 650;
`;
export const When = styled.p`color: var(--site-muted); font-size: 13px; margin-top: 5px;`;
export const Summary = styled.p`margin-top: 12px; white-space: pre-wrap; overflow-wrap: anywhere;`;
export const State = styled.p`color: var(--site-muted); padding-block: 12px;`;
export const Apply = styled.a`
  ${buttonPrimary}
  white-space: nowrap;
`;
