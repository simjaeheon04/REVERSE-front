import styled, { keyframes } from "styled-components";
import { enterMotion } from "../../../styles/motionStyles";
import { Inner as HomeInner } from "../HomeSection.styles";

const drift = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

export const Section = styled.section`
  --stack-lift: clamp(24px, 17svh - 100px, 56px);
  background: linear-gradient(var(--site-background), var(--site-panel) 82%);
  scroll-margin-top: calc(66px + var(--stack-lift));
  @media (max-width: 740px), (max-width: 1020px) and (orientation: portrait) {
    --stack-lift: 10px;
  }
`;
export const Inner = styled(HomeInner)`
  display: grid;
  align-items: center;
  grid-template-columns: 41fr 54fr;
  gap: 5%;
  @media (max-width: 760px) {
    grid-template-columns: 100%;
    gap: var(--home-item-gap);
  }
`;
export const Introduction = styled.div<{ $revealed: boolean }>`
  --enter-offset: 14px;
  ${({ $revealed }) => $revealed && enterMotion}
  @media (prefers-reduced-motion: no-preference) { animation-duration: 500ms; }
`;
export const Description = styled.p`
  max-width: 460px;
  margin-top: var(--home-heading-gap);
  color: var(--site-muted);
  font-size: clamp(15px, 1.45vw, 18px);
  line-height: 1.85;
  word-break: keep-all;
  text-wrap: balance;
  letter-spacing: -.025em;
  & + & { margin-top: 8px; }
  strong { color: var(--site-text); font-weight: 700; }
  @media (max-width: 760px) { max-width: none; }
`;
export const StackArea = styled(HomeInner)`
  position: relative;
  bottom: var(--stack-lift);
  margin-bottom: calc(var(--home-section) - var(--stack-lift));
  padding-block: 8px;

  mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);
  @media (prefers-reduced-motion: reduce) { mask-image: none; }
`;
export const Track = styled.div`
  display: flex;
  width: max-content;
  animation: ${drift} 42s linear infinite;
  @media (prefers-reduced-motion: reduce) {
    width: 100%;
    animation: none;
  }
`;
export const Marquee = styled.div`
  overflow: hidden;
  @media (prefers-reduced-motion: reduce) {
    overflow: visible;
  }
`;
export const StackList = styled.ul<{ $duplicate: boolean }>`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-around;
  min-width: min(100vw, var(--site-shell));
  gap: 16px;
  margin: 0;
  padding: 0 16px 0 0;
  list-style: none;
  @media (prefers-reduced-motion: reduce) {
    display: ${({ $duplicate }) => $duplicate ? "none" : "flex"};
    flex-wrap: wrap;
    flex-shrink: 1;
    justify-content: center;
    min-width: 0;
    width: 100%;
    padding: 0 20px;
    gap: 12px;
  }
`;
export const StackItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 12px;
  min-width: 144px;
  padding: 12px 20px;
  color: var(--site-text);
  font-size: 15px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
  @media (max-width: 720px) {
    min-width: 116px;
  }
  @media (prefers-reduced-motion: reduce) {
    min-width: 0;
    padding: 6px 8px;
  }
`;
export const StackIcon = styled.img`
  display: block;
  width: clamp(30px, 3vw, 36px);
  height: auto;
  flex-shrink: 0;
  object-fit: contain;
`;
