import styled, { keyframes } from "styled-components";
import { enterMotion } from "../../../styles/motionStyles";

const lift = keyframes`
  to { transform: translateY(-42px) rotate(-4deg); }
`;

export const Art = styled.div`
  position: relative;
  width: 100%;
  isolation: isolate;
  --enter-offset: 22px;
  ${enterMotion}
  @media (prefers-reduced-motion: no-preference) { animation-duration: 700ms; }
  &::before {
    content: "";
    position: absolute;
    inset: -26% -28%;
    z-index: -1;
    background:
      repeating-linear-gradient(67.38deg, #93bfe04a 0 1px, transparent 1px 58px),
      repeating-linear-gradient(-43.48deg, #93bfe04a 0 1px, transparent 1px 66px),
      radial-gradient(ellipse 34% 41% at 34% 37%, #ffe2d4a6, transparent),
      radial-gradient(ellipse 34% 40% at 69% 37%, #c3f4e7ba, transparent),
      radial-gradient(ellipse at 50% 64%, #d8efff, transparent 62%);
    mask-image: radial-gradient(ellipse, black 22%, transparent 68%);
  }
  @media (max-width: 740px), (max-width: 1020px) and (orientation: portrait) {
    width: min(100%, 52svh, 510px);
  }
`;

export const Board = styled.svg`
  display: block;
  width: 100%;
  overflow: visible;
  user-select: none;
  filter: drop-shadow(0 12px 10px #21488224) drop-shadow(0 32px 28px #406aa62b);
  @media (prefers-reduced-motion: no-preference) {
    @supports (animation-timeline: scroll()) {
      animation: ${lift} linear both;
      animation-timeline: scroll(root);
      animation-range: 0 78svh;
    }
  }
`;

export const Switch = styled.g`
  @media (prefers-reduced-motion: no-preference) {
    > g > g { transition: transform 200ms cubic-bezier(.2, .8, .2, 1.35); }
    @media (hover: hover) {
      &:hover > g > g { transform: translateY(8px); }
    }
    &:active > g > g { transform: translateY(12px); }
  }
`;
