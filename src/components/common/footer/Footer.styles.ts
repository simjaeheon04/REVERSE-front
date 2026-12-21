import styled from "styled-components";

export const Footer = styled.footer`
  background: var(--site-surface);
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.6;
  word-break: keep-all;
  a {
    color: inherit;
    text-decoration: none;
    @media (prefers-reduced-motion: no-preference) { transition: color 160ms ease; }
  }
  a:hover { color: var(--site-accent); }
  @media (max-width: 600px) { font-size: 13px; }
`;

export const Inner = styled.div`
  max-width: var(--site-shell);
  margin-inline: auto;
  padding-inline: var(--site-gutter);
`;

export const Top = styled.div<{ $compact: boolean }>`
  display: flex;
  align-items: center;
  gap: 2px 18px;
  padding-block: ${({ $compact }) => $compact ? "10px" : "20px 10px"};
  font-size: 13px;
  > a { font-size: 18px; color: var(--site-text); }
  @media (max-width: 600px) {
    font-size: 12px;
    column-gap: 8px;
    padding-block: 10px;
    ${({ $compact }) => $compact && `
      flex-wrap: wrap;
      p { order: 1; width: 100%; }
    `}
  }
`;

export const ExternalLinks = styled.nav`
  display: flex;
  margin-left: auto;
  margin-right: -8px;
  color: var(--site-text);
  a {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
  }
  svg {
    width: 24px;
    height: 24px;
    stroke: currentColor;
    fill: none;
    stroke-width: 1.8;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
`;

export const Body = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 22px;
  border-top: 1px solid var(--site-input-border);
  padding-block: 24px 32px;
  @media (max-width: 600px) {
    flex-direction: column;
    padding-block: 20px 26px;
    gap: 16px;
  }
`;

export const Credit = styled.p`
  font-size: 18px;
  font-weight: 700;
  color: var(--site-text);
  margin-bottom: 6px;
  > span { color: var(--site-cyan); }
`;

export const Nav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0 clamp(16px, 2vw, 28px);
  margin-top: 18px;
  font-weight: 600;
  color: var(--site-text);
  a { padding-block: 8px; }
  @media (max-width: 600px) { margin-top: 8px; }
`;

export const Contacts = styled.address`
  display: grid;
  gap: 14px;
  font-style: normal;
  strong { display: block; color: var(--site-text); font-size: 16px; }
  a { display: inline-flex; flex-wrap: wrap; gap: 0 8px; padding-block: 2px; }
  span { font-variant-numeric: tabular-nums; white-space: nowrap; }
  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
    gap: 12px;
    strong { font-size: 14px; }
  }
`;
