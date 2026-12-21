import styled, { css } from "styled-components";
import { enterMotion } from "../../styles/motionStyles";

export type HomeAccent = "blue" | "coral" | "mint";

export const Section = styled.section`
  padding-top: var(--home-section);
  scroll-margin-top: 66px;
  word-break: keep-all;
`;

export const Inner = styled.div`
  width: min(var(--home-width), 100% - 2 * var(--home-gutter));
  margin-inline: auto;
`;

export const Heading = styled.h2`
  text-align: left;
  color: #10243f;
  font: 800 var(--home-title)/1.15 Arial, sans-serif;
  letter-spacing: -.045em;
  &::after {
    content: "";
    display: inline-block;
    width: .14em;
    height: .14em;
    margin-left: .065em;
    border-radius: 25%;
    background: #429efa;
  }
`;

export const Header = styled.header`
  margin-bottom: var(--home-heading-gap);
  p {
    margin-top: 12px;
    font-size: clamp(14px, 1.4vw, 16px);
    color: var(--site-muted);
    line-height: 1.7;
    letter-spacing: -.02em;
    text-wrap: balance;
  }
`;

export const Status = styled.p`
  padding-block: 36px;
  color: var(--site-muted);
  line-height: 1.7;
  text-align: center;
`;

export type RevealProps = { $revealed: boolean; $order: number };

export const reveal = css<RevealProps>`
  min-width: 0;
  --enter-offset: 18px;
  ${({ $revealed }) => $revealed && enterMotion}
  @media (prefers-reduced-motion: no-preference) {
    animation-duration: 480ms;
    animation-delay: ${({ $order }) => Math.min($order, 4) * 65}ms;
  }
  &:focus-within { animation: none; }
`;
