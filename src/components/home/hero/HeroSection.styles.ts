import styled from "styled-components";

export const Section = styled.section`
  background: linear-gradient(white 80%, var(--site-background));
  isolation: isolate;
  overflow: hidden;
`;

export const Inner = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 47% 53%;
  align-items: center;
  min-height: 100svh;
  max-width: var(--site-shell);
  margin: auto;
  padding: 100px var(--site-gutter);
  @media (max-width: 740px), (max-width: 1020px) and (orientation: portrait) {
    grid-template-columns: 100%;
    align-content: center;
    justify-items: center;
    gap: clamp(18px, 4svh, 46px);
    padding-block: 96px 70px;
    text-align: center;
  }
  @media (max-height: 610px) {
    padding-block: 78px 66px;
  }
`;

export const Scroll = styled.a`
  position: absolute;
  bottom: clamp(10px, 4svh, 48px);
  left: var(--site-gutter);
  display: flex;
  align-items: center;
  min-height: 44px;
  gap: 10px;
  color: var(--site-muted);
  text-transform: uppercase;
  font: 600 11px/1.3 Arial, sans-serif;
  letter-spacing: .14em;
  text-decoration: none;
  &:hover { color: var(--site-accent); }
  @media (prefers-reduced-motion: no-preference) {
    svg { transition: translate 200ms ease; }
    &:hover svg { translate: 0 4px; }
  }
  @media (max-width: 740px), (max-width: 1020px) and (orientation: portrait) {
    left: 50%;
    translate: -50% 0;
    bottom: 12px;
  }
`;
