import styled, { css, keyframes } from "styled-components";
import { Link } from "react-router-dom";
import * as C from "../FormField/AuthControls.styles";
import * as F from "../FormField/FormField.styles";

export const Layout = styled.div`
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  color-scheme: light;
  background: var(--site-background);
  color: var(--site-text);
  font-size: 14px;
  line-height: 1.6;
  :is(a, button, input, select, textarea):focus-visible {
    outline: 2px solid var(--site-accent);
    outline-offset: 3px;
  }
`;
export const Header = styled.header<{ $product: boolean }>`
  min-height: 64px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-inline: max(24px, calc((100% - 1280px) / 2));
  ${({ $product }) => $product && css`
    min-height: 72px;
    justify-content: space-between;
    gap: 16px;
    border-bottom: 1px solid color-mix(in srgb, var(--site-text) 10%, transparent);
  `}
`;
export const HeaderBrand = styled(Link)`
  color: var(--site-text);
  font-size: 20px;
  font-weight: 850;
  line-height: 1;
  letter-spacing: -.055em;
  text-decoration: none;
  span { color: var(--site-cyan); }
`;
export const BackLink = styled(Link)`
  color: var(--site-muted);
  font-size: 13px;
  text-decoration: none;
  &:hover { color: var(--site-accent); }
`;
export const Main = styled.main<{ $signup: boolean }>`
  flex: 1;
  display: grid;
  place-items: ${({ $signup }) => $signup ? "start center" : "center"};
  padding: ${({ $signup }) => $signup ? "34px 24px 64px" : "48px 24px 72px"};
  @media (max-width: 600px) { padding-inline: 20px; }
`;

const cardEntrance = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fieldControl = css`
  min-width: 0;
  width: 100%;
  margin: 0;
  padding: 0 14px;
  border: 1px solid var(--site-border);
  border-radius: 6px;
  background: #fff;
  color: var(--site-text);
  font: inherit;
  &::placeholder { color: var(--site-muted); }
  &:focus { border-color: var(--site-cyan); box-shadow: 0 0 0 3px var(--site-highlight); }
`;

export const TextArea = styled.textarea`
  ${fieldControl}
  min-height: 92px;
  padding: 12px 14px;
  resize: vertical;
`;

export const Panel = styled.section<{ $signup: boolean }>`
  width: min(100%, ${({ $signup }) => $signup ? "480px" : "420px"});
  @media (prefers-reduced-motion: no-preference) {
    animation: ${cardEntrance} 320ms ease-out both;
  }
  ${C.Form} { display: grid; gap: 18px; }
  ${F.Field} { gap: 8px; min-width: 0; margin: 0; }
  ${F.Label} { font-size: 13px; font-weight: 600; line-height: 1.4; }
  ${C.Input}, ${C.Select} { ${fieldControl} height: 48px; }
  ${C.PrimaryButton} { min-height: 48px; margin: 0; }
  ${C.GhostButton} { min-height: 48px; margin: 0; }
  ${C.Row} { grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
  ${C.EmailRow} {
    grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) auto;
    gap: 8px;
    @media (max-width: 420px) {
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      ${C.GhostButton} { grid-column: 1 / -1; width: auto; justify-self: end; }
    }
  }
  ${({ $signup }) => !$signup && css`
    padding: clamp(24px, 5vw, 36px);
    border: 1px solid var(--site-border);
    border-radius: var(--site-radius);
    background: var(--site-panel);
    ${C.Input} {
      border-radius: 9px;
      &:focus-visible { outline: none; }
      &:focus { border-color: var(--site-accent); box-shadow: 0 0 0 3px var(--site-highlight); }
    }
  `}
`;
export const Brand = styled(Link)`
  display: block;
  width: max-content;
  margin: 0 auto 26px;
  color: inherit;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -1px;
  text-decoration: none;
  span { color: var(--site-cyan); }
`;
export const Intro = styled.div<{ $product: boolean }>`
  margin-bottom: ${({ $product }) => $product ? "24px" : "30px"};
  text-align: ${({ $product }) => $product ? "left" : "center"};
  h1 { font-size: 30px; font-weight: 650; letter-spacing: -.04em; }
  p { margin-top: 6px; color: var(--site-muted); }
`;
export const Footer = styled.footer`
  padding: 22px 24px;
  text-align: center;
  color: var(--site-muted);
  font-size: 12px;
`;
export const Switch = styled.p`
  margin-top: 24px;
  text-align: center;
  color: var(--site-muted);
  font-size: 13px;
`;
export const TextLink = styled(Link)`
  color: var(--site-accent);
  font-weight: 650;
  text-decoration: none;
  &:hover { text-decoration: underline; text-underline-offset: 3px; }
`;
export const Status = styled.p<{ $type?: "error" | "success" }>`
  border-left: 3px solid ${({ $type }) => $type === "error" ? "var(--site-error)" : "var(--site-cyan)"};
  background: ${({ $type }) => $type === "error" ? "#f9eae9" : "var(--site-surface)"};
  color: ${({ $type }) => $type === "error" ? "var(--site-error)" : "var(--site-accent)"};
  padding: 9px 12px;
  font-size: 13px;
`;
export const PasswordWrap = styled.div`
  position: relative;
  && ${C.Input} { padding-right: 68px; }
`;
export const PasswordToggle = styled.button`
  position: absolute;
  right: 8px;
  top: 7px;
  height: 34px;
  min-width: 48px;
  padding: 0 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--site-accent);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
`;
