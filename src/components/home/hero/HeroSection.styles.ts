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
  min-height: min(81svh, 740px);
  max-width: var(--site-shell);
  margin: auto;
  padding: 100px var(--site-gutter) 36px;
  @media (max-width: 740px), (max-width: 1020px) and (orientation: portrait) {
    grid-template-columns: 100%;
    align-content: center;
    justify-items: center;
    gap: clamp(18px, 4svh, 46px);
    padding-block: 96px 36px;
    text-align: center;
  }
  @media (max-height: 610px) {
    padding-block: 78px 28px;
  }
`;
