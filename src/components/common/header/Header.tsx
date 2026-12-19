import { useId, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import * as S from "./Header.styles";
import { SiteWordmark } from "../SiteWordmark";
import type { HeaderProps } from "./Header.types";

export default function Header({
  menus, isHome = false, logo = "REVERSE", loginText = "LOGIN", myPageText,
  loginDisabled = false, canAccessAdmin = false, onLogoClick, onMyPageClick, onLoginClick,
}: HeaderProps) {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileId = useId();
  const mobileButton = useRef<HTMLButtonElement>(null);
  const groupButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const allowed = (path?: string) => !!path && (canAccessAdmin || !path.startsWith("/admin"));
  const matches = (path?: string, exact = false) => {
    if (!path) return false;
    const [route, fragment] = path.split("#");
    if (fragment) return pathname === route && hash === "#" + fragment;
    return pathname === route || (!exact && route !== "/" && pathname.startsWith(route + "/"));
  };
  const close = () => { setOpen(null); setMobileOpen(false); };

  return (
    <S.Wrapper $home={isHome} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }} onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (open) {
        groupButtons.current[open]?.focus();
        setOpen(null);
      } else if (mobileOpen) {
        mobileButton.current?.focus();
        setMobileOpen(false);
      }
    }}>
      <S.Bar>
        {logo && <S.Brand type="button" aria-label="REVERSE 홈" onClick={() => { close(); onLogoClick?.(); }}>
          <SiteWordmark>{logo}</SiteWordmark>
        </S.Brand>}
        <S.MobileToggle ref={mobileButton} type="button" aria-expanded={mobileOpen} aria-controls={mobileId}
          aria-label={mobileOpen ? "닫기" : "메뉴"}
          onClick={() => { setMobileOpen(!mobileOpen); setOpen(null); }}>
          <span aria-hidden="true" />
        </S.MobileToggle>
        <S.Navigation id={mobileId} aria-label="주 메뉴" $mobileOpen={mobileOpen} data-open={mobileOpen}>
          {menus.map((menu) => {
            if (!allowed(menu.path)) return null;
            const sections = menu.sections?.map((section) => ({
              ...section, items: section.items.filter((item) => allowed(item.path)),
            })).filter((section) => section.items.length);
            const expanded = open === menu.key;
            const active = matches(menu.path) || !!sections?.some((section) => section.items.some((item) => matches(item.path)));
            return (
              <S.Group key={menu.key}>
                <S.NavLink to={menu.path!} $active={active} aria-current={matches(menu.path, true) ? "page" : undefined} onClick={close}>
                  {menu.label}
                </S.NavLink>
                {!!sections?.length && <>
                  <S.GroupToggle ref={(element) => { groupButtons.current[menu.key] = element; }} type="button"
                    aria-label={menu.label + " 하위 메뉴"} aria-expanded={expanded} aria-controls={mobileId + menu.key}
                    onClick={() => setOpen(expanded ? null : menu.key)}><span aria-hidden="true" /></S.GroupToggle>
                  <S.Dropdown id={mobileId + menu.key} hidden={!expanded}>
                    {sections.map((section) => <div key={section.title}>
                      <S.GroupLabel>{section.title}</S.GroupLabel>
                      {section.items.map((item) => <S.DropLink key={item.label} to={item.path!}
                        aria-current={matches(item.path) ? "page" : undefined} onClick={() => {
                          close();
                          const fragment = item.path?.split("#")[1];
                          if (fragment) requestAnimationFrame(() => document.getElementById(fragment)?.scrollIntoView());
                        }}>{item.label}</S.DropLink>)}
                    </div>)}
                  </S.Dropdown>
                </>}
              </S.Group>
            );
          })}
          <S.Account>
            {myPageText && <S.Action type="button" onClick={() => { close(); onMyPageClick?.(); }}>{myPageText}</S.Action>}
            <S.Action $primary={!myPageText} type="button" disabled={loginDisabled} onClick={() => { close(); onLoginClick?.(); }}>{loginText}</S.Action>
          </S.Account>
        </S.Navigation>
      </S.Bar>
    </S.Wrapper>
  );
}
