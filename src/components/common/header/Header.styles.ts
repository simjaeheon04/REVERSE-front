import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import { mobileQuery } from "./useHeaderMenu";

export const Wrapper = styled.header<{ $home: boolean; $scrolled: boolean; $mobileOpen: boolean }>`
  --header-height: 72px;
  position: sticky;
  top: 0;
  z-index: 100;
  flex: none;
  background: var(--site-panel);
  ${({ $home, $scrolled, $mobileOpen }) => $home && css`
    margin-bottom: calc(-1 * var(--header-height));
    background: ${$mobileOpen ? "var(--site-panel)" : $scrolled ? "var(--site-header-glass)" : "transparent"};
    backdrop-filter: ${$scrolled ? "blur(16px)" : "none"};
  `}
  @media (prefers-reduced-motion: no-preference) {
    transition: background-color 170ms ease, backdrop-filter 170ms ease;
  }
`;

export const Bar = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  height: var(--header-height);
  max-width: var(--site-shell);
  margin-inline: auto;
  padding-inline: var(--site-gutter);
  @media ${mobileQuery} { grid-template-columns: 1fr auto; }
`;

const resetButton = css`
  background: transparent;
  border: 0;
  color: inherit;
  font: inherit;
  cursor: pointer;
`;

export const Brand = styled.button`
  ${resetButton}
  display: flex;
  align-items: center;
  justify-self: start;
  min-height: 44px;
  color: #10243f;
  font-size: 23px;
  @media ${mobileQuery} { font-size: 21px; }
`;

const reveal = css`
  opacity: 1;
  visibility: visible;
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 170ms ease, translate 170ms ease, grid-template-rows 170ms ease, visibility 0s;
  }
`;

const hide = css`
  opacity: 0;
  pointer-events: none;
  visibility: hidden;
  translate: 0 -5px;
  @media (prefers-reduced-motion: no-preference) { transition-delay: 0s, 0s, 0s, 170ms; }
`;

export const Navigation = styled.nav<{ $mobileOpen: boolean }>`
  display: grid;
  grid-column: 2 / -1;
  grid-template-columns: subgrid;
  align-items: center;
  @media ${mobileQuery} {
    ${reveal}
    ${({ $mobileOpen }) => !$mobileOpen && hide}
    position: absolute;
    top: 100%;
    grid-column: auto;
    grid-template-columns: minmax(0, 1fr);
    inset-inline: 0;
    max-height: calc(100dvh - var(--header-height));
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 4px var(--site-gutter) max(24px, env(safe-area-inset-bottom));
    background: var(--site-panel);
    box-shadow: 0 18px 28px -20px #10243f30;
  }
`;

export const Menus = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(32px, 2.8vw, 40px);
  @media ${mobileQuery} { display: block; }
`;

export const Group = styled.div`
  position: relative;
  min-width: 0;
`;

const navItem = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 46px;
  color: var(--site-text);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -.025em;
  white-space: nowrap;
  text-decoration: none;
  @media (prefers-reduced-motion: no-preference) { transition: color 170ms ease; }
  &:is(:hover, :focus-visible, [aria-expanded=true], [aria-current=page]) { color: var(--site-accent); }
  @media ${mobileQuery} { min-height: 50px; width: 100%; font-size: 16px; }
`;

export const NavLink = styled(Link)`
  ${navItem}
`;

export const Trigger = styled.button<{ $active?: boolean }>`
  ${resetButton}
  ${navItem}
  ${({ $active }) => $active && css`color: var(--site-accent);`}
`;

export const Chevron = styled.span`
  width: 6px;
  height: 6px;
  margin: 0 2px 3px;
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  transform: rotate(45deg);
  [aria-expanded=true] > & { transform: translate(0, 3px) rotate(225deg); color: var(--site-cyan); }
  @media (prefers-reduced-motion: no-preference) { transition: transform 170ms ease; }
  @media ${mobileQuery} { width: 8px; height: 8px; margin-right: 6px; }
`;

export const Dropdown = styled.div<{ $profile?: boolean }>`
  ${reveal}
  position: absolute;
  top: 100%;
  ${({ $profile }) => $profile ? css`right: 0;` : css`left: -20px;`}
  min-width: 176px;
  padding-top: 4px;
  &[inert] { ${hide} }
  @media ${mobileQuery} {
    position: static;
    padding: 0;
    display: grid;
    grid-template-rows: 1fr;
    min-width: 0;
    &[inert] { grid-template-rows: 0fr; translate: none; }
    > div { overflow: hidden; }
  }
`;

export const Items = styled.div`
  padding: 7px;
  border-radius: 12px;
  background: var(--site-panel);
  box-shadow: 0 8px 32px #19365514, 0 2px 6px #1936550a;
  @media ${mobileQuery} {
    box-shadow: none;
    padding: 0 0 8px;
  }
`;

const dropItem = css`
  display: block;
  width: 100%;
  padding: 11px 13px;
  border-radius: 7px;
  line-height: 1.4;
  color: var(--site-text);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -.02em;
  text-align: left;
  &:is(:hover, :focus-visible, [aria-current=page]) {
    background: #eaf7ff;
    color: var(--site-accent);
  }
  &:focus-visible { outline-offset: -2px; }
  @media (prefers-reduced-motion: no-preference) { transition: background-color 150ms, color 150ms; }
  @media ${mobileQuery} { padding: 12px 16px; color: var(--site-muted); }
`;

export const DropLink = styled(Link)`${dropItem}`;
export const DropButton = styled.button`
  ${resetButton}
  ${dropItem}
`;

export const Account = styled.div`
  display: flex;
  align-items: center;
  justify-self: end;
  gap: 18px;
  min-width: 0;
  @media ${mobileQuery} {
    margin-top: 14px;
    width: 100%;
    gap: 10px;
    align-items: flex-start;
    > a, > ${Group} { flex: 1; }
  }
`;

export const Login = styled(Link)`
  ${navItem}
  font-size: 14px;
  justify-content: center;
  min-height: 38px;
  &[aria-disabled=true] { opacity: .6; pointer-events: none; }
  @media ${mobileQuery} {
    min-height: 44px;
    border-radius: 10px;
    background: var(--site-surface);
  }
`;

export const Signup = styled(Login)`
  color: white;
  background: #10243f;
  padding-inline: 18px;
  border-radius: 10px;
  &:is(:hover, :focus-visible) { background: var(--site-accent); color: white; }
  @media (prefers-reduced-motion: no-preference) { transition: background-color 170ms ease; }
`;

export const Bell = styled.button`
  ${resetButton}
  display: grid;
  place-items: center;
  width: 36px;
  height: 44px;
  color: var(--site-muted);
  cursor: help;
  @media ${mobileQuery} {
    height: 50px;
    width: auto;
    font-size: 12px;
    gap: 2px;
    align-content: center;
    &::after { content: "준비 중"; }
  }
`;

export const Avatar = styled.span`
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--site-highlight);
  color: var(--site-text);
  font-size: 14px;
  font-weight: 700;
`;

export const Name = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 6em;
  font-size: 14px;
  @media ${mobileQuery} { margin-right: auto; max-width: none; }
`;

export const MobileToggle = styled.button`
  ${resetButton}
  display: none;
  @media ${mobileQuery} { display: grid; }
  place-items: center;
  width: 44px;
  height: 44px;
  margin-right: -10px;
  color: #10243f;
  span::before, span::after {
    content: "";
    display: block;
    width: 22px;
    height: 2px;
    background: currentColor;
    border-radius: 2px;
    @media (prefers-reduced-motion: no-preference) { transition: transform 170ms ease; }
  }
  span::before { transform: translateY(-3px); }
  span::after { transform: translateY(3px); }
  &[aria-expanded=true] span::before { transform: translateY(1px) rotate(45deg); }
  &[aria-expanded=true] span::after { transform: translateY(-1px) rotate(-45deg); }
`;
