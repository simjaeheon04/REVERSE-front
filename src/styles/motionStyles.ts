import { css, keyframes } from "styled-components";

const enter = keyframes`
  from { opacity: 0; translate: 0 var(--enter-offset, 5px); }
  to { opacity: 1; translate: 0 0; }
`;

export const enterMotion = css`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${enter} 180ms cubic-bezier(.2, .75, .25, 1) both;
  }
`;
