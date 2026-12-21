import styled from "styled-components";

export const Page = styled.main`
  flex: 1;
  width: 100%;
  background: var(--site-panel);
  color: var(--site-text);
  padding-block: clamp(36px, 5vw, 68px) clamp(60px, 7vw, 100px);
`;

export const Intro = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  max-width: var(--site-shell);
  margin: 0 auto;
  padding-inline: var(--site-gutter);
  @media (max-width: 620px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

export const Title = styled.h1`
  font: 800 var(--site-title)/1.15 Arial, sans-serif;
  color: #10243f;
  letter-spacing: -.045em;
  &::after {
    content: "";
    display: inline-block;
    width: .14em;
    height: .14em;
    margin-left: .065em;
    background: #429efa;
    border-radius: 25%;
  }
`;

export const Filters = styled.form`
  display: flex;
  gap: 12px;
  min-width: 0;
  font-size: 14px;
`;

export const Search = styled.label`
  display: flex;
  align-items: center;
  padding-inline: 13px;
  gap: 9px;
  background: var(--site-background);
  border: 1px solid var(--site-border);
  color: var(--site-muted);
  border-radius: 10px;
  height: 42px;
  width: 226px;
  min-width: 0;
  &:focus-within { outline: 2px solid var(--site-accent); outline-offset: 2px; }
  svg { flex: none; }
  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    color: var(--site-text);
    background: transparent;
    border: 0;
    font-size: inherit;
    &:focus-visible { outline: none; }
    &::placeholder { color: var(--site-muted); }
  }
  @media (max-width: 620px) { flex: 1; input { font-size: 16px; } }
`;

export const Message = styled.div`
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 18px;
  min-height: 48vh;
  color: var(--site-muted);
  button { border: 0; color: var(--site-accent); background: none; cursor: pointer; font-size: 15px; }
`;

export const Gallery = styled.section`
  --width: clamp(284px, 25vw, 440px);
  --height: calc(var(--width) * .84);
  overflow: clip;
  margin-top: 8px;
  &:focus-visible { outline-offset: -3px; }
  @media (max-width: 740px) { --width: min(66vw, 340px); }
`;

export const Stage = styled.div`
  position: relative;
  padding-top: clamp(40px, 5vw, 72px);
  height: calc(var(--height) + clamp(40px, 5vw, 72px) + 150px);
  user-select: none;
  touch-action: pan-y pinch-zoom;
  background: radial-gradient(ellipse 65% 48% at 50% 47%, #dff2ff 0%, #f1f8ff 52%, transparent 100%);
  @media (max-width: 740px) {
    height: calc(var(--height) + 180px);
  }
`;

export const Frame = styled.span`
  display: block;
  width: 100%;
  height: var(--height, auto);
  aspect-ratio: 4 / 3;
  border-radius: clamp(14px, 1.4vw, 20px);
  background: var(--site-surface);
  overflow: hidden;
  box-shadow: 0 12px 30px -14px #163c632b;
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
`;

export const Name = styled.strong`
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin: 24px auto 8px;
  font-size: clamp(23px, 2vw, 32px);
  line-height: 1.25;
  font-weight: 750;
  letter-spacing: -.035em;
`;

export const Description = styled.span`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  font-size: clamp(14px, 1.1vw, 16px);
  line-height: 1.65;
  color: var(--site-muted);
  letter-spacing: -.015em;
  word-break: keep-all;
  overflow-wrap: anywhere;
  text-wrap: balance;
`;

export const Card = styled.button<{ $offset: number; $hidden: boolean }>`
  position: absolute;
  left: 50%;
  width: var(--width);
  border: 0;
  padding: 0;
  color: #10243f;
  background: none;
  font: inherit;
  cursor: pointer;
  transform-origin: 50% calc(var(--height) / 2);
  ${({ $offset, $hidden }) => {
    const depth = Math.abs($offset);
    const side = Math.sign($offset);
    const x = [0, 92, 170, 220][depth] * side;
    const angle = [0, 35, 74, 86][depth] * -side;
    return `
      z-index: ${5 - depth};
      transform: translateX(calc(-50% + ${x}% + var(--drag, 0px)))
        perspective(calc(var(--width) * 3)) rotateY(${angle}deg) scale(${1 - depth * .085});
      opacity: ${$hidden ? 0 : [1, .88, .65][depth]};
      pointer-events: ${$hidden ? "none" : "auto"};
    `;
  }}
  ${Frame} {
    position: relative;
    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to right, #10243f38, transparent 95%);
      opacity: ${({ $offset }) => $offset === 0 ? 0 : 1};
      transform: scaleX(${({ $offset }) => $offset < 0 ? -1 : 1});
      @media (prefers-reduced-motion: no-preference) { transition: opacity 500ms ease; }
    }
  }
  &[aria-current] ${Frame} { box-shadow: 0 18px 40px -16px #14345642; }
  &:focus-visible { outline: none; }
  &:focus-visible ${Frame} { outline: 3px solid var(--site-accent); outline-offset: 5px; }
  @media (hover: hover) {
    &:not([aria-hidden=true]):hover { opacity: 1; }
    &[aria-current]:hover ${Name} { color: var(--site-accent); }
  }
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 500ms cubic-bezier(.25,.1,.25,1), opacity 440ms ease;
    [style*="--drag"] > & { transition: none; }
  }
  @media (max-width: 740px) {
    &:not([aria-current]) :is(${Name}, ${Description}) { opacity: 0; }
    @media (prefers-reduced-motion: no-preference) {
      ${Name}, ${Description} { transition: opacity 280ms ease; }
    }
    ${Name} { margin-top: 20px; }
  }
`;

export const SrOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  overflow: hidden;
`;

export const Retry = styled.button`
  display: block;
  cursor: pointer;
  margin: 18px auto 0;
  text-align: center;
  border: 0;
  background: transparent;
  color: var(--site-muted);
  font-size: 13px;
`;
