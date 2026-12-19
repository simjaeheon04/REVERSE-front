import styled from "styled-components";
import { buttonSecondary } from "../../../styles/buttonStyles";
export { Heading as Title } from "../HomeSection.styles";

export const Section = styled.section`
  padding: var(--home-section) var(--home-gutter) 0;
  color: var(--site-text);
  word-break: keep-all;
  scroll-margin-top: 60px;
  &:last-of-type { padding-bottom: var(--home-section); }
`;
export const Inner = styled.div`
  max-width: var(--home-width);
  margin: 0 auto;
`;
export const Header = styled.div`
  text-align: center;
  min-width: 0;
  margin-bottom: 36px;
`;
export const Subtitle = styled.p`
  margin-inline: auto;
  max-width: 640px;
  margin-top: 8px;
  color: var(--site-muted);
  font-size: 16px;
  line-height: 1.75;
`;
export const RuleList = styled.div`
  width: 100%;
  min-width: 0;
  border-top: 1px solid var(--site-border);
`;
export const ExpandIcon = styled.span`
  position: relative;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-left: auto;
  &::before, &::after {
    content: "";
    position: absolute;
    background: var(--site-accent);
  }
  &::before { left: 3px; top: 9px; width: 14px; height: 2px; }
  &::after { left: 9px; top: 3px; width: 2px; height: 14px; }
`;
export const RuleItem = styled.div`
  border-bottom: 1px solid var(--site-border);
`;
export const RuleSummary = styled.button`
  width: 100%;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 24px 0;
  cursor: pointer;
  &:hover { color: var(--site-accent); }
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 4px; }
  @media (max-width: 480px) { gap: 12px; }
`;
export const DocumentIcon = styled.span`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--site-surface);
  color: var(--site-accent);
`;
export const DocumentInfo = styled.span`
  display: grid;
  gap: 7px;
  min-width: 0;
`;
export const DocumentTitle = styled.span`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  overflow-wrap: anywhere;
`;
export const DocumentVersion = styled.span`
  font-size: 14px;
  color: var(--site-muted);
  line-height: 1.5;
`;
export const RuleContent = styled.p`
  padding: 24px 28px 32px;
  color: var(--site-muted);
  font-size: 16px;
  line-height: 1.9;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  @media (max-width: 480px) { padding: 20px; }
`;
export const Modal = styled.dialog`
  width: min(760px, calc(100% - 32px));
  max-height: calc(100svh - 48px);
  margin: auto;
  padding: 0;
  overflow-y: auto;
  border: 1px solid var(--site-border);
  border-radius: 20px;
  background: var(--site-surface);
  color: var(--site-text);
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.4);

  &::backdrop {
    background: rgba(14, 15, 19, 0.75);
    backdrop-filter: blur(6px);
  }
`;
export const ModalHeader = styled.div`
  position: sticky;
  top: 0;
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 20px;
  padding: 24px 28px;
  border-bottom: 1px solid var(--site-border);
  background: var(--site-surface);

  @media (max-width: 480px) { padding: 20px; }
`;
export const ModalTitle = styled.h3`
  font-size: clamp(22px, 4vw, 28px);
  line-height: 1.4;
  overflow-wrap: anywhere;
`;
export const ModalVersion = styled.p`
  margin-top: 8px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.5;
`;
export const CloseButton = styled.button`
  ${buttonSecondary}
  flex-shrink: 0;
  min-width: 60px;
`;
export const StateMessage = styled.p`
  padding: 24px 0;
  border-top: 1px solid var(--site-border);
  color: var(--site-muted);
  font-size: 16px;
  line-height: 1.75;
`;
