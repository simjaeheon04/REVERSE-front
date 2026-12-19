import styled from "styled-components";

export const Page = styled.main`
  min-height: calc(100vh - 74px);
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  background: var(--site-background);
`;

export const Content = styled.section`
  min-height: calc(100vh - 74px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px 120px;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    padding: 32px 16px 72px;
  }
`;
