import { SiteWordmark } from "../SiteWordmark";
import * as S from "./Footer.styles";

const footerMenus = [
  { label: "Projects", href: "/#project-intro" },
  { label: "Our Team", href: "/#officer-intro" },
  { label: "Club Guidelines", href: "/#regulations" },
];

export default function Footer({ compact = false }: { compact?: boolean }) {
  return (
    <S.Footer>
      <S.Inner $compact={compact}>
        <S.Brand href="/" aria-label="REVERSE 홈">
          <SiteWordmark>REVERSE</SiteWordmark>
        </S.Brand>
        <S.CopyText>© REVERSE · Namseoul University</S.CopyText>
        {!compact && (
          <S.Nav aria-label="푸터 메뉴">
            {footerMenus.map((menu) => (
              <a key={menu.href} href={menu.href}>{menu.label}</a>
            ))}
          </S.Nav>
        )}
        <S.ExternalLinks aria-label="공식 외부 링크">
          <a
            href="https://www.instagram.com/nsu_reverse/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="REVERSE 인스타그램 (새 탭)"
          >
            <S.LinkIcon aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </S.LinkIcon>
            Instagram
          </a>
          <a
            href="https://nsu.ac.kr/?m1=home"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="남서울대학교 홈페이지 (새 탭)"
          >
            <S.LinkIcon aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-6 9 6H3ZM5 10v9m5-9v9m4-9v9m5-9v9M3 21h18" />
            </S.LinkIcon>
            남서울대학교
          </a>
        </S.ExternalLinks>
      </S.Inner>
    </S.Footer>
  );
}
