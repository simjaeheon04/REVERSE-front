import styled, { keyframes } from "styled-components";
import { enterMotion } from "../../../styles/motionStyles";

const drift = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

export const Section = styled.section`
  padding-top: clamp(54px, 6.5vw, 90px);
  background: linear-gradient(var(--site-background), var(--site-panel) 82%);
  scroll-margin-top: 66px;
`;
export const Inner = styled.div`
  max-width: var(--site-shell);
  margin-inline: auto;
  padding-inline: var(--home-gutter);
  display: grid;
  align-items: center;
  grid-template-columns: 41fr 54fr;
  gap: 5%;
  @media (max-width: 760px) {
    grid-template-columns: 100%;
    gap: 28px;
  }
`;
export const Introduction = styled.div<{ $revealed: boolean }>`
  --enter-offset: 14px;
  ${({ $revealed }) => $revealed && enterMotion}
  @media (prefers-reduced-motion: no-preference) { animation-duration: 500ms; }
  @media (max-width: 760px) { text-align: center; }
`;
export const Description = styled.p`
  max-width: 460px;
  margin-top: 20px;
  color: var(--site-muted);
  font-size: clamp(15px, 1.45vw, 18px);
  line-height: 1.85;
  word-break: keep-all;
  text-wrap: balance;
  letter-spacing: -.025em;
  & + & { margin-top: 8px; }
  strong { color: var(--site-text); font-weight: 700; }
  @media (max-width: 760px) {
    margin-inline: auto;
  }
`;
export const StackArea = styled.div`
  position: relative;
  max-width: var(--site-shell);
  margin: clamp(28px, 5vw, 60px) auto 0;
  padding-block: 17px;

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
