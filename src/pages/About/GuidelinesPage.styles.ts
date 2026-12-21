import styled from "styled-components";

export const Download = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--site-text);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  min-height: 42px;
  &:hover { color: var(--site-accent); }
`;

export const Layout = styled.div`
  margin-top: clamp(32px, 4vw, 52px);
  padding-top: clamp(24px, 3.5vw, 44px);
  border-top: 1px solid #1936551a;
  display: grid;
  grid-template-columns: minmax(210px, 25%) minmax(0, 750px);
  gap: clamp(36px, 6vw, 88px);
  align-items: start;
  @media (max-width: 800px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
`;

export const Contents = styled.nav`
  position: sticky;
  top: 100px;
  max-height: calc(100dvh - 132px);
  overflow-y: auto;
  padding: 4px;
  font-size: 15px;
  line-height: 1.5;
  strong { display: block; margin: 0 10px 16px; }
  button { display: none; }
  @media (max-width: 800px) {
    top: 72px;
    z-index: 1;
    padding: 4px 0;
    background: white;
    strong { display: none; }
    button {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 44px;
      padding: 0 14px;
      border: 0;
      border-radius: 8px;
      background: #eaf7ff;
      font-size: 15px;
      font-weight: 700;
      color: var(--site-text);
      cursor: pointer;
      span { font-size: 20px; }
    }
  }
`;

export const Index = styled.ol<{ $expanded: boolean }>`
  list-style: none;
  li { position: relative; margin-block: 4px; }
  a {
    display: block;
    text-decoration: none;
    color: var(--site-muted);
    padding: 11px 38px 11px 12px;
    border-radius: 8px;
    font-weight: 500;
    white-space: pre-line;
  }
  a:hover, a[aria-current] { background: #eaf7ff; color: var(--site-accent); }
  a[aria-current] { font-weight: 700; }
  summary {
    position: absolute;
    right: 0;
    top: 0;
    width: 38px;
    height: 44px;
    list-style: none;
    cursor: pointer;
    display: grid;
    place-items: center;
    color: var(--site-muted);
  }
  summary::-webkit-details-marker { display: none; }
  summary::after {
    content: "";
    width: 6px;
    height: 6px;
    border: solid currentColor;
    border-width: 0 1.5px 1.5px 0;
    transform: rotate(45deg);
  }
  details[open] summary::after { transform: rotate(225deg); }
  details a { font-size: 14px; padding: 8px 10px 8px 24px; }
  :focus-visible { outline-offset: -2px; }
  @media (max-width: 800px) {
    display: ${({ $expanded }) => $expanded ? "block" : "none"};
  }
`;

export const Article = styled.article`
  font-size: clamp(16px, 1.35vw, 17px);
  line-height: 1.78;
  letter-spacing: -.012em;
  &:only-child { grid-column: 1 / -1; max-width: 750px; }
  > :is(h2, h3, p) { white-space: pre-wrap; }
  h2, h3 {
    color: #10243f;
    line-height: 1.5;
    letter-spacing: -.03em;
    scroll-margin-top: 104px;
    @media (max-width: 800px) { scroll-margin-top: 148px; }
  }
  h2 { font-size: clamp(21px, 2vw, 26px); margin: 64px 0 24px; }
  h3 { font-size: 18px; margin: 32px 0 10px; }
  > :first-child { margin-top: 0; }
  h2 + h3 { margin-top: 0; }
  p { margin-top: 8px; color: #304962; }
  p:empty { height: .5em; }
  p[data-type="item"] { padding-left: 1.4em; text-indent: -1.4em; }
`;

export const History = styled.section`
  li {
    list-style: none;
    padding-block: 12px;
    font-size: 16px;
    border-top: 1px solid #1936551a;
  }
  a { color: var(--site-accent); text-underline-offset: 4px; }
  span { color: var(--site-muted); margin-left: 16px; font-size: 14px; }
`;
