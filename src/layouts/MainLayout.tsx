import { useLayoutEffect } from "react";
import { matchPath, Outlet, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import styled from "styled-components";
import Header from "../components/common/header/Header";
import { headerMenus } from "../components/common/header/headerData";
import { useAuthStore } from "../stores/authStore";
import { isAdminRole } from "../utils/admin";

const Layout = styled.div`
  min-height: 100vh;
  min-height: 100dvh;
  background: var(--site-background);
  color: var(--site-text);

  &:has(> footer) {
    display: flex;
    flex-direction: column;
    > footer { margin-top: auto; }
  }
`;

export default function MainLayout() {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const isAccountEntry = ["/login", "/signup"].some((path) => matchPath(path, pathname));
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const isProfileLoading = useAuthStore((state) => state.isProfileLoading);
  const roleName = useAuthStore((state) => state.roleName);
  const logout = useAuthStore((state) => state.logout);

  useLayoutEffect(() => {
    if (navigationType === "POP" || hash) return;
    if (pathname === "/recruit" || pathname === "/recruit/apply" ||
        pathname === "/project" || matchPath("/project/:projectId", pathname)) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, navigationType]);

  const handleLogoClick = () => {
    navigate("/");
    window.setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }, 0);
  };

  const handleAuthClick = async () => {
    if (isAuthenticated) {
      await logout();
      navigate("/");
      return;
    }

    navigate("/login");
  };

  return (
    <Layout>
      {!isAccountEntry && (
        <Header
          menus={headerMenus}
          isHome={pathname === "/"}
          loginText={isAuthenticated ? "LOGOUT" : "LOGIN"}
          myPageText={isAuthenticated ? "MY PAGE" : undefined}
          loginDisabled={isLoading || isProfileLoading}
          canAccessAdmin={isAdminRole(roleName)}
          onLogoClick={handleLogoClick}
          onMyPageClick={() => navigate("/mypage")}
          onLoginClick={() => void handleAuthClick()}
        />
      )}
      <Outlet />
    </Layout>
  );
}
