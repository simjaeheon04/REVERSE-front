import { useId, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { SiteWordmark } from "../SiteWordmark";
import { headerMenus } from "./headerData";
import { useHeaderMenu } from "./useHeaderMenu";
import type { HeaderProps } from "./Header.types";
import * as S from "./Header.styles";

type DropdownProps = {
  menu: Omit<ReturnType<typeof useHeaderMenu>, "header" | "mobileButton">;
  label: ReactNode;
  children: ReactNode;
  active?: boolean;
  profile?: boolean;
};

function Dropdown({ menu, label, children, active, profile }: DropdownProps) {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const expanded = menu.open?.id === id;

  return (
    <S.Group
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") menu.hover(id);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && menu.open?.hovered &&
            !panel.current?.contains(document.activeElement)) menu.dismiss(id);
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) menu.dismiss(id);
      }}
      onKeyDown={(event) => {
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        if (!expanded || menu.open?.hovered) menu.toggle(id);
        requestAnimationFrame(() => {
          const items = Array.from(panel.current?.querySelectorAll<HTMLElement>("a, button:enabled") ?? []);
          const index = items.findIndex((item) => item === document.activeElement);
          const start = index === -1 && step < 0 ? 0 : index;
          items[(start + step + items.length) % items.length]?.focus();
        });
      }}
    >
      <S.Trigger
        id={id}
        type="button"
        $active={active}
        aria-expanded={expanded}
        aria-controls={id + "-items"}
        onClick={() => menu.toggle(id)}
      >
        {label}
        <S.Chevron aria-hidden="true" />
      </S.Trigger>
      <S.Dropdown ref={panel} id={id + "-items"} $profile={profile} inert={!expanded}>
        <div><S.Items>{children}</S.Items></div>
      </S.Dropdown>
    </S.Group>
  );
}

export default function Header({
  isHome, isAuthenticated, userName, loginDisabled, canAccessAdmin, onLogoClick, onLogout,
}: HeaderProps) {
  const { pathname, hash } = useLocation();
  const { header, mobileButton, ...menu } = useHeaderMenu();
  const navId = useId();
  const name = userName?.trim() || "내 프로필";
  const matches = (path: string) => path.includes("#")
    ? pathname + hash === path
    : pathname === path || pathname.startsWith(path + "/");

  return (
    <S.Wrapper ref={header} $home={isHome} $scrolled={menu.scrolled} $mobileOpen={menu.mobileOpen}>
      <S.Bar>
        <S.Brand type="button" aria-label="REVERSE 홈" onClick={() => { menu.close(); onLogoClick(); }}>
          <SiteWordmark>REVERSE</SiteWordmark>
        </S.Brand>
        <S.MobileToggle
          type="button"
          ref={mobileButton}
          aria-expanded={menu.mobileOpen}
          aria-controls={navId}
          aria-label={menu.mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
          onClick={menu.toggleMobile}
        >
          <span aria-hidden="true" />
        </S.MobileToggle>
        <S.Navigation id={navId} aria-label="주 메뉴" $mobileOpen={menu.mobileOpen}>
          <S.Menus>
            {headerMenus.map((group) => {
              if ("path" in group) {
                return (
                  <S.NavLink key={group.path} to={group.path} onClick={menu.close}
                    aria-current={matches(group.path) ? "page" : undefined}>
                    {group.label}
                  </S.NavLink>
                );
              }
              const active = group.items.some((item) => matches(item.path));
              return (
                <Dropdown key={group.label} label={group.label} active={active} menu={menu}>
                  {group.items.map((item) => (
                    <S.DropLink key={item.path} to={item.path}
                      aria-current={matches(item.path) ? "page" : undefined}
                      onClick={(event) => {
                        menu.close();
                        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                        const fragment = item.path.split("#")[1];
                        if (fragment && isHome) {
                          document.getElementById(fragment)?.scrollIntoView();
                        }
                      }}>
                      {item.label}
                    </S.DropLink>
                  ))}
                </Dropdown>
              );
            })}
          </S.Menus>
          <S.Account>
            {isAuthenticated ? (
              <>
                <S.Bell type="button" aria-disabled="true" aria-label="알림 준비 중" title="알림 준비 중">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 8a6 6 0 0 0-12 0c0 6-2.5 6-2.5 9h17C20.5 14 18 14 18 8ZM10 20a2.5 2.5 0 0 0 4 0" />
                  </svg>
                </S.Bell>
                <Dropdown menu={menu} profile active={matches("/mypage") || matches("/admin") || matches("/vote")}
                  label={<><S.Avatar aria-hidden="true">{name[0]}</S.Avatar><S.Name>{name}</S.Name></>}>
                  <S.DropLink to="/mypage" onClick={menu.close}>마이페이지</S.DropLink>
                  <S.DropLink to="/vote" onClick={menu.close}>투표</S.DropLink>
                  {canAccessAdmin && <S.DropLink to="/admin" onClick={menu.close}>관리자 페이지</S.DropLink>}
                  <S.DropButton type="button" disabled={loginDisabled}
                    onClick={() => { menu.close(); onLogout(); }}>로그아웃</S.DropButton>
                </Dropdown>
              </>
            ) : (
              <>
                <S.Login to="/login" aria-disabled={loginDisabled}
                  onClick={(event) => loginDisabled ? event.preventDefault() : menu.close()}>로그인</S.Login>
                <S.Signup to="/signup" onClick={menu.close}>회원가입</S.Signup>
              </>
            )}
          </S.Account>
        </S.Navigation>
      </S.Bar>
    </S.Wrapper>
  );
}
