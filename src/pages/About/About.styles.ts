import styled from "styled-components";

export const Page = styled.main`
  flex: 1;
  width: 100%;
  background: var(--site-panel);
  color: var(--site-text);
  word-break: keep-all;
  overflow-wrap: anywhere;
`;

export const Inner = styled.div`
  max-width: var(--site-shell);
  margin-inline: auto;
  padding: clamp(42px, 5.5vw, 72px) var(--site-gutter) clamp(80px, 9vw, 120px);
`;

export const Intro = styled.header`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  h1 {
    font: 800 var(--site-title)/1.15 Arial, sans-serif;
    letter-spacing: -.045em;
    color: #10243f;
    &::after {
      content: "";
      display: inline-block;
      width: .14em;
      height: .14em;
      margin-left: .065em;
      border-radius: 25%;
      background: #429efa;
    }
  }
  p {
    font-size: clamp(15px, 1.4vw, 16px);
    color: var(--site-muted);
    line-height: 1.7;
    margin-top: 14px;
    letter-spacing: -.02em;
  }
`;

export const Status = styled.p`
  margin-block: 80px;
  text-align: center;
  line-height: 1.75;
  color: var(--site-muted);
`;
