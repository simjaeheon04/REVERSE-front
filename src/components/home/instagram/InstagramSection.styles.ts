import styled, { keyframes } from "styled-components";
import { Header as HomeHeader } from "../HomeSection.styles";

export const Header = styled(HomeHeader)`
  container-type: inline-size;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  white-space: nowrap;
`;

// Each pass moves exactly one of the three identical groups.
const drift = keyframes`
  to { transform: translateX(calc(-100% / 3)); }
`;

export const Group = styled.div`
  display: flex;
  gap: var(--home-item-gap);
  padding-right: var(--home-item-gap);
`;

export const Track = styled.div<{ $paused: boolean }>`
  display: flex;
  width: max-content;
  margin-inline: auto;
  animation: ${drift} 58s linear infinite;
  animation-play-state: ${({ $paused }) => $paused ? "paused" : "running"};
  @media (hover: hover) {
    &:hover { animation-play-state: paused; }
  }
  &:active { animation-play-state: paused; }
`;

export const Feed = styled.div`
  container-type: inline-size;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 5%, #000 95%, transparent);

  /* Keyboard and reduced-motion users can scroll the original links directly. */
  &:has(:focus-visible) {
    mask-image: none;
    overflow-x: auto;
    ${Track} { animation: none; }
    ${Group}[aria-hidden] { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    overflow-x: auto;
    ${Track} { animation: none; }
    ${Group}[aria-hidden] { display: none; }
  }
`;

export const Post = styled.a`
  display: block;
  position: relative;
  width: max(160px, calc((100cqw - 4 * var(--home-item-gap)) / 4.5));
  aspect-ratio: 4 / 5;
  border-radius: var(--home-image-radius);
  overflow: hidden;
  color: white;
  img { display: block; width: 100%; height: auto; }
  span {
    position: absolute;
    inset: 0;
    padding: 20px 16px;
    background: linear-gradient(#08111fd9, transparent 55%);
    font-size: clamp(16px, 1.4vw, 20px);
    line-height: 1.4;
    font-weight: 700;
    letter-spacing: -.035em;
    opacity: 0;
  }
  &:focus-visible { outline-offset: -4px; }
  &:is(:hover, :focus-visible) span { opacity: 1; }
  @media (prefers-reduced-motion: no-preference) {
    span { transition: opacity 200ms; }
    img { transition: transform 350ms; }
    &:hover img { transform: scale(1.035); }
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: clamp(4px, 1vw, 12px);
  margin-block: -5px;
  a, button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    color: var(--site-text);
    &:hover { color: var(--site-accent); }
  }
  a { min-height: 44px; text-decoration: none; font-weight: 600; }
  a svg { color: #d92c72; }
  button {
    border: 0;
    cursor: pointer;
    background: transparent;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    &:hover { background: var(--site-surface); }
    @media (prefers-reduced-motion: reduce) { display: none; }
  }
  @media (max-width: 480px) {
    a { font-size: 13px; gap: 4px; }
    a svg { width: 18px; height: 18px; }
    a span[aria-hidden] { display: none; }
  }
  @container (max-width: 328px) {
    a { width: 40px; }
    a span { display: none; }
  }
`;
