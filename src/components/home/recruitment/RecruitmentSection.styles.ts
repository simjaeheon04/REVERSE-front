import { Link } from "react-router-dom";
import styled from "styled-components";
import { buttonPrimary } from "../../../styles/buttonStyles";

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 200px var(--home-gutter) 160px;
  text-align: center;
  word-break: keep-all;
  text-wrap: balance;

  @media (max-width: 768px) {
    padding-block: 80px;
  }

  #home-content > & {
    scroll-snap-align: none;
  }

  h2 {
    color: #10243f;
    font-size: clamp(26px, 3vw, 40px);
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -.045em;
  }
  p {
    margin-top: var(--home-heading-gap);
    color: var(--site-muted);
    font-size: clamp(15px, 1.45vw, 18px);
    line-height: 1.75;
    letter-spacing: -.025em;
  }
`;

export const Action = styled(Link)`
  ${buttonPrimary}
  margin-top: clamp(26px, 3vw, 38px);
  min-height: clamp(50px, 5vw, 60px);
  padding-inline: clamp(28px, 3vw, 38px);
  border-radius: 999px;
  font-size: clamp(16px, 1.4vw, 18px);
  font-weight: 700;
  letter-spacing: -.025em;
  @media (prefers-reduced-motion: no-preference) {
    svg { transition: translate 180ms ease; }
    &:hover svg { translate: 3px 0; }
  }
`;
