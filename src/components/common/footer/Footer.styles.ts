import styled from "styled-components";

export const Footer = styled.footer`
  background: var(--site-surface);
  color: var(--site-muted);
  a {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    text-decoration: none;
    white-space: nowrap;
    @media (prefers-reduced-motion: no-preference) { transition: color 160ms ease; }
  }
  a:hover { color: var(--site-accent); }
`;

export const Inner = styled.div<{ $compact: boolean }>`
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  grid-template-areas: "brand copy menu external";
  align-items: center;
  column-gap: clamp(18px, 2vw, 32px);
  max-width: var(--site-shell);
  margin-inline: auto;
  padding: ${({ $compact }) => $compact ? "10px" : "20px"} var(--site-gutter);
  font-size: 13px;
  line-height: 1.4;

  @media (max-width: ${({ $compact }) => $compact ? "650px" : "980px"}) {
    grid-template-columns: 1fr auto;
    grid-template-areas: "brand external" "copy menu";
    padding-block: 12px;
  }
  @media (max-width: 650px) {
    grid-template-areas: "brand external" "menu menu" "copy copy";
    column-gap: 8px;
    font-size: 12px;
  }
  @media (max-width: 350px) {
    padding-inline: 12px;
  }
  @media (max-width: 315px) {
    grid-template-columns: 1fr;
    grid-template-areas: "brand" "menu" "external" "copy";
  }
`;

export const Brand = styled.a`
  grid-area: brand;
  justify-self: start;
  color: #10243f;
  font-size: 18px;
  @media (max-width: 650px) { font-size: 16px; }
  @media (max-width: 350px) { font-size: 15px; }
`;

export const CopyText = styled.p`
  grid-area: copy;
  font-size: 12px;
  @media (max-width: 650px) { margin-block: 4px; }
`;

export const Nav = styled.nav`
  grid-area: menu;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  column-gap: clamp(14px, 1.7vw, 24px);
  font-weight: 500;
  a { color: inherit; }
  @media (max-width: 650px) { justify-content: flex-start; }
`;

export const ExternalLinks = styled.nav`
  grid-area: external;
  display: flex;
  justify-content: flex-end;
  gap: clamp(12px, 1.7vw, 24px);
  a {
    gap: 7px;
    color: var(--site-text);
    font-weight: 600;
  }
  @media (max-width: 650px) { a { gap: 5px; } }
  @media (max-width: 350px) { gap: 8px; }
`;

export const LinkIcon = styled.svg`
  width: 21px;
  height: 21px;
  @media (max-width: 650px) { width: 18px; height: 18px; }
  @media (prefers-reduced-motion: no-preference) {
    transition: translate 180ms ease;
    a:hover & { translate: 0 -2px; }
  }
`;
