import { createGlobalStyle } from "styled-components";
import { sitePalette } from "./sitePalette";

const GlobalStyle = createGlobalStyle`
  :root {
    ${sitePalette}
    color-scheme: light;
    accent-color: var(--site-accent);
  }
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    width: 100%;
    min-height: 100%;
    margin: 0;
    padding: 0;
  }

  body {
    overflow-x: hidden;
    background-color: var(--site-background);
    color: var(--site-text);
    font-family: Pretendard, Geist, Inter, "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "Segoe UI", sans-serif;
    line-height: 1;
  }

  :is(button, input, select, textarea) { font-family: inherit; }
  :is(button, input, select, textarea):disabled { cursor: not-allowed; }

  @media (min-width: 1021px) and (prefers-reduced-motion: no-preference) {
    html:has(#home-content) { scroll-snap-type: y proximity; }
    #home-content > section { scroll-snap-align: start; }
  }

  :is(a, button, input, select, textarea):focus-visible {
    outline: 2px solid var(--site-accent);
    outline-offset: 3px;
  }
`;

export default GlobalStyle;
