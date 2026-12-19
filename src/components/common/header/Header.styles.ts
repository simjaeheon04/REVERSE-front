import styled, { css, keyframes } from "styled-components";
import { Link } from "react-router-dom";
import { buttonPrimary, buttonQuiet } from "../../../styles/buttonStyles";
import { enterMotion } from "../../../styles/motionStyles";

const frost = keyframes`
  from { background: transparent; backdrop-filter: blur(0); box-shadow: none; }
  to { background: var(--site-header-glass); backdrop-filter: blur(16px); box-shadow: 0 4px 24px #10243f0a; }
`;

export const Wrapper = styled.header<{ $home: boolean }>`
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--site-header-glass);
  box-shadow: 0 4px 24px #10243f0a;
  backdrop-filter: blur(16px);
  ${({ $home }) => $home && css`
    margin-bottom: -66px;
    background: rgb(255 255 255 / 72%);
    box-shadow: none;
    @supports (animation-timeline: scroll()) {
      animation: ${frost} linear both;
      animation-timeline: scroll(root);
      animation-range: 0 24vh;
    }
  `}
`;
export const Bar = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 66px;
  max-width: var(--site-shell);
  margin-inline: auto;
  padding-inline: var(--site-gutter);
  gap: 20px;
`;
export const Brand = styled.button`
  display: flex;
  align-items: center;
  flex: none;
  min-height: 44px;
  color: #10243f;
  font-size: 23px;
  border: 0;
  background: none;
  cursor: pointer;
  @media (max-width: 900px) { font-size: 21px; }
`;
export const Navigation = styled.nav<{ $mobileOpen: boolean }>`
  display: flex;
  align-items: center;
  flex: 1;
  gap: clamp(14px, 2.3vw, 36px);
  @media (min-width: 901px) { > :first-child { margin-left: auto; } }
  @media (max-width: 900px) {
    display: ${({ $mobileOpen }) => $mobileOpen ? "grid" : "none"};
    position: absolute;
    top: 100%;
    inset-inline: 0;
    max-height: calc(100dvh - 74px);
    overflow: auto;
    gap: 6px;
    padding: 12px var(--site-gutter) 22px;
    background: var(--site-panel);
    box-shadow: 0 18px 28px -16px #10243f26;
    &[data-open="true"] { ${enterMotion} }
  }
`;
export const Group = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  @media (max-width: 900px) { flex-wrap: wrap; justify-content: space-between; border-bottom: 1px solid var(--site-border); }
`;
export const NavLink = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  min-height: 42px;
  white-space: nowrap;
  color: ${({ $active }) => $active ? "#246db9" : "var(--site-text)"};
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -.02em;
  text-decoration: none;
  &:hover { color: #246db9; }
  @media (prefers-reduced-motion: no-preference) { transition: color 160ms ease; }
`;
export const GroupToggle = styled.button`
  display: grid;
  place-items: center;
  width: 24px;
  min-height: 42px;
  border: 0;
  background: transparent;
  color: var(--site-muted);
  cursor: pointer;
  border-radius: 8px;
  span {
    width: 6px;
    height: 6px;
    border: solid currentColor;
    border-width: 0 1.5px 1.5px 0;
    transform: translateY(-1px) rotate(45deg);
  }
  &:hover, &[aria-expanded=true] { color: #246db9; }
  &[aria-expanded=true] span { transform: translateY(1px) rotate(225deg); }
  @media (prefers-reduced-motion: no-preference) { span { transition: transform 160ms ease; } }
  @media (max-width: 900px) { width: 42px; }
`;
export const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  left: -18px;
  min-width: 204px;
  padding: 10px;
  border: 1px solid #19365512;
  border-radius: 14px;
  background: var(--site-panel);
  box-shadow: 0 16px 36px -10px rgb(25 54 85 / 16%);
  &:not([hidden]) { ${enterMotion} }
  & > div + div { margin-top: 10px; }
  @media (max-width: 900px) {
    position: static;
    width: 100%;
    box-shadow: none;
    margin-bottom: 10px;
    background: var(--site-background);
    border: none;
  }
`;
export const GroupLabel = styled.p`
  padding: 6px 10px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 600;
`;
export const DropLink = styled(Link)`
  display: block;
  padding: 10px;
  border-radius: 8px;
  line-height: 1.4;
  color: var(--site-text);
  text-decoration: none;
  font-size: 13px;
  &:hover, &[aria-current=page] { background: var(--site-surface); color: var(--site-accent); }
`;
export const Account = styled.div`
  display: flex;
  gap: 8px;
  @media (min-width: 901px) {
    min-width: 116px;
    margin-left: auto;
    justify-content: flex-end;
  }
  @media (max-width: 900px) { padding-top: 10px; button { flex: 1; } }
`;
export const Action = styled.button<{ $primary?: boolean }>`
  ${({ $primary }) => $primary ? buttonPrimary : buttonQuiet}
  padding: 0 18px;
  border-radius: 9px;
  min-height: 36px;
  letter-spacing: .025em;
  ${({ $primary }) => $primary && css`background: #10243f;`}
  font-size: 12px;
  white-space: nowrap;
`;
export const MobileToggle = styled.button`
  display: none;
  @media (max-width: 900px) { display: grid; }
  place-items: center;
  width: 44px;
  height: 44px;
  margin-right: -10px;
  background: transparent;
  color: #10243f;
  border: none;
  cursor: pointer;
  span::before, span::after {
    content: "";
    display: block;
    width: 22px;
    height: 2px;
    background: currentColor;
    border-radius: 2px;
    @media (prefers-reduced-motion: no-preference) { transition: transform 160ms ease; }
  }
  span::before { transform: translateY(-3px); }
  span::after { transform: translateY(3px); }
  &[aria-expanded=true] span::before { transform: translateY(1px) rotate(45deg); }
  &[aria-expanded=true] span::after { transform: translateY(-1px) rotate(-45deg); }
`;
