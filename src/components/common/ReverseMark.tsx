import styled, { keyframes } from "styled-components";

const assemble = keyframes`
  from { opacity: 0; transform: translateX(7px); }
  to { opacity: 1; transform: translateX(0); }
`;

const Mark = styled.svg`
  width: 36px;
  height: auto;
  flex: none;
  @media (prefers-reduced-motion: no-preference) {
    rect { animation: ${assemble} 460ms ease-out backwards; }
    rect:nth-of-type(2) { animation-delay: 100ms; }
    rect:nth-of-type(3) { animation-delay: 200ms; }
  }
`;

export default function ReverseMark() {
  return (
    <Mark viewBox="0 0 36 20" fill="currentColor" aria-hidden="true">
      <path d="M8 0h4v4H8zm-4 4h4v4H4zm-4 4h20v4H0zm4 4h4v4H4zm4 4h4v4H8z" />
      <rect x="22" y="8" width="4" height="4" fill="var(--site-cyan)" />
      <rect x="28" y="4" width="4" height="4" fill="var(--site-sky)" />
      <rect x="33" y="12" width="3" height="3" fill="var(--site-sky)" />
    </Mark>
  );
}
