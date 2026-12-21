import styled from "styled-components";

export const Page = styled.main`
  --home-width: calc(var(--site-shell) - 2 * var(--site-gutter));
  --home-title: clamp(30px, 3.45vw, 44px);
  --home-gutter: var(--site-gutter);
  --home-section: clamp(54px, 7.5vw, 96px);
  --home-heading-gap: clamp(22px, 2.5vw, 32px);
  --home-item-gap: clamp(16px, 2vw, 28px);
  --home-image-radius: clamp(12px, 1.25vw, 16px);
  --home-blue: #246db9;
  --home-coral: #c34e31;
  --home-mint: #087b69;
  background: var(--site-panel);
  color: var(--site-text);
  position: relative;
  overflow: clip;
`;

export const Chapters = styled.nav`
  position: fixed;
  z-index: 5;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  display: grid;
  padding: 0;
  @media (max-width: 1020px) { display: none; }
`;

export const ChapterLink = styled.a`
  position: relative;
  display: grid;
  place-items: center;
  width: 28px;
  height: 30px;
  color: var(--site-muted);
  text-decoration: none;
  &::after { content: ""; width: 4px; height: 4px; border-radius: 6px; background: currentColor; }
  &[aria-current=location] { color: var(--site-accent); }
  &[aria-current=location]::after { height: 13px; }
  @media (prefers-reduced-motion: no-preference) {
    &::after { transition: height 180ms ease, background-color 180ms ease; }
  }
  span {
    display: none;
    position: absolute;
    right: 100%;
    white-space: nowrap;
    padding: 8px;
    background: var(--site-panel);
    border-radius: 4px;
    font-size: 12px;
  }
  &:hover span, &:focus-visible span { display: block; }
`;

export const ChapterProgress = styled.progress`
  position: fixed;
  z-index: 101;
  inset: 0 0 auto;
  width: 100%;
  height: 2px;
  appearance: none;
  border: none;
  background: transparent;
  &::-webkit-progress-bar { background: transparent; }
  &::-webkit-progress-value { background: var(--site-cyan); }
  &::-moz-progress-bar { background: var(--site-cyan); }
  @media (max-width: 1020px) { display: none; }
`;
