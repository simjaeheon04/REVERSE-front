export type HeaderLink = { label: string; path: string };
export type HeaderMenuItem =
  | HeaderLink
  | { label: string; items: HeaderLink[] };

export interface HeaderProps {
  isHome: boolean;
  isAuthenticated: boolean;
  userName: string | null;
  loginDisabled: boolean;
  canAccessAdmin: boolean;
  onLogoClick: () => void;
  onLogout: () => void;
}
