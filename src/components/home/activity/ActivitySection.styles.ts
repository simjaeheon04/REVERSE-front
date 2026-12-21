import styled from "styled-components";

export const Panels = styled.div`
  container-type: inline-size;
  display: flex;
  gap: var(--home-item-gap);
  height: clamp(345px, 35vw, 440px);
  @media (max-width: 760px) {
    flex-direction: column;
    height: clamp(450px, 86vw, 550px);
  }
`;

export const Label = styled.span`
  position: relative;
  isolation: isolate;
  white-space: nowrap;
  font-size: clamp(19px, 2.2vw, 30px);
  font-weight: 800;
  letter-spacing: -.045em;
  text-shadow: 0 2px 10px #0005;
  &::after {
    content: "";
    position: absolute;
    z-index: -1;
    right: -.4em;
    top: -.28em;
    width: 1.15em;
    aspect-ratio: 1;
    border-radius: 50%;
    background: #58caffb8;
  }
`;

export const Details = styled.span`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 54cqw;
  padding: clamp(22px, 3vw, 38px);
  color: #ffffffe6;
  text-align: left;
  font-size: clamp(15px, 1.35vw, 18px);
  line-height: 1.65;
  letter-spacing: -.025em;
  word-break: keep-all;
  text-wrap: pretty;
  opacity: 0;
  transform: translateY(12px);
  span { font-weight: 700; color: #b6e6ff; }
  strong {
    display: block;
    margin: 6px 0 12px;
    font-size: clamp(24px, 2.5vw, 34px);
    line-height: 1.3;
    letter-spacing: -.05em;
    color: white;
  }
  @media (max-width: 760px) {
    width: 100%;
    padding: 20px;
    font-size: 14px;
    strong { font-size: clamp(21px, 5vw, 26px); }
  }
`;

export const Panel = styled.button`
  position: relative;
  display: grid;
  place-items: center;
  flex: 1 1 0;
  min-width: 0;
  min-height: 0;
  padding: 0;
  border: 0;
  border-radius: var(--home-image-radius);
  overflow: hidden;
  cursor: pointer;
  font: inherit;
  color: white;
  background: #243448;
  img, &::before, &::after {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  &::before, &::after { content: ""; pointer-events: none; }
  &::before { z-index: 1; background: #07142166; }
  &::after {
    background: linear-gradient(transparent 12%, #040c1866 44%, #040912f5);
    opacity: 0;
  }
  ${Label}, ${Details} { z-index: 2; }
  &[aria-expanded="true"] {
    flex-grow: 2.8;
    cursor: default;
    &::before, ${Label} { opacity: 0; }
    &::after, ${Details} { opacity: 1; }
    ${Details} { transform: translateY(0); }
  }
  @media (prefers-reduced-motion: no-preference) {
    transition: flex-grow 480ms cubic-bezier(.22,.68,.22,1);
    &::before, &::after { transition: opacity 340ms; }
    ${Details}, ${Label} { transition: opacity 100ms; }
    &[aria-expanded="true"] ${Details} {
      transition: opacity 240ms 150ms, transform 300ms 150ms;
    }
    &[aria-expanded="false"] ${Label} { transition-delay: 180ms; }
  }
`;
