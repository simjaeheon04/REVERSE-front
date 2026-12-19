import styled from "styled-components";
import { Link } from "react-router-dom";
import { buttonPrimary, buttonSecondary } from "../../../styles/buttonStyles";
import { enterMotion } from "../../../styles/motionStyles";

export const Content = styled.div`
  --enter-offset: 12px;
  --ink: #10243f;
  ${enterMotion}
  @media (prefers-reduced-motion: no-preference) { animation-duration: 500ms; }
  @media (max-width: 740px), (max-width: 1020px) and (orientation: portrait) {
    --headline-size: min(15.4vw, 84px);
    --align: center;
  }
`;

export const Kicker = styled.p`
  display: flex;
  align-items: center;
  justify-content: var(--align, start);
  gap: 10px;
  color: #246db9;
  font: 700 13px/1.5 "SFMono-Regular", Consolas, monospace;
  letter-spacing: .11em;
  text-transform: uppercase;
`;

export const Title = styled.h1`
  margin: 16px 0 0 -.045em;
  color: var(--ink);
  font: 800 var(--headline-size, min(7.8vw, 96px))/1.04 Arial, sans-serif;
  letter-spacing: -.04em;
  &::after {
    content: "";
    display: inline-block;
    margin-left: .07em;
    width: .13em;
    height: .13em;
    background: #429efa;
    border-radius: 25%;
  }
`;

export const Subtitle = styled.p`
  margin-top: 16px;
  color: var(--site-muted);
  font-size: clamp(14px, 1.48vw, 18px);
  font-weight: 500;
  letter-spacing: -.035em;
  line-height: 1.6;
  word-break: keep-all;
  text-wrap: balance;
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: var(--align, start);
  flex-wrap: wrap;
  gap: 12px;
  margin-top: clamp(26px, 3vw, 38px);
  a {
    min-height: 46px;
    gap: 14px;
    padding-inline: clamp(14px, 1.65vw, 22px);
    border-radius: 10px;
    font-size: 14px;
    @media (prefers-reduced-motion: no-preference) {
      svg { transition: translate .2s ease; }
    }
  }
  @media (max-width: 370px) {
    gap: 8px;
    a { padding-inline: 11px; gap: 8px; }
  }
`;

export const Explore = styled.a`
  ${buttonPrimary}
  background: var(--ink);
  @media (prefers-reduced-motion: no-preference) {
    &:hover svg { translate: 0 2px; }
  }
`;

export const Recruit = styled(Link)`
  ${buttonSecondary}
  background: white;
  @media (prefers-reduced-motion: no-preference) {
    &:hover svg { translate: 2px -2px; }
  }
`;
