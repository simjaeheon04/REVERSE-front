import styled from "styled-components";

export const Frame = styled.section`
  position: relative;
  width: 100%;
  max-width: 624px;
  min-height: 560px;
  border-radius: 8px;
  padding: 20px;
  border: none;
  background: var(--site-surface);
  overflow: hidden;
  isolation: isolate;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    padding: 1px;
    border-radius: 8px;
    background: var(--site-border);
    -webkit-mask: linear-gradient(#fff 0 0) content-box,
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
    z-index: 0;
  }

  @media (max-width: 768px) {
    min-height: auto;
    padding: 14px;

    &::before {
      border-radius: 8px;
    }
  }
`;

export const Inner = styled.div`
  width: 100%;
  min-height: 520px;
  border-radius: 8px;
  padding: 20px 26px 30px;
  border: 1px solid var(--site-border);
  background: var(--site-background);
  color: var(--site-text);

  @media (max-width: 768px) {
    min-height: auto;
    padding: 18px 18px 24px;
  }
`;

export const TopArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-bottom: 40px;

  img {
    filter: var(--site-logo-filter);
  }
`;

export const Title = styled.svg`
  margin-top: 8px;

  text {
    fill: var(--site-text);
    font-family: "Barlow", sans-serif;
    font-size: 24px;
    font-weight: 700;
    letter-spacing: 0.015em;
  }
`;
