import { aboutLinks } from "../header/headerData";
import { clubContacts, instagramUrl } from "../../../constants/clubContact";
import { SiteWordmark } from "../SiteWordmark";
import * as S from "./Footer.styles";

const footerMenus = [
  ...aboutLinks.map(({ label, path }) => ({ label, href: path })),
  { label: "Projects", href: "/#project-intro" },
  { label: "Activities", href: "/#activities" },
  { label: "모집 신청", href: "/#recruitment" },
];

function OfficialLinks() {
  return (
    <S.ExternalLinks aria-label="공식 외부 링크">
      <a href={instagramUrl} target="_blank" rel="noopener noreferrer"
        aria-label="REVERSE 인스타그램 (새 탭)" title="Instagram">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a href="https://nsu.ac.kr/?m1=home" target="_blank" rel="noopener noreferrer"
        aria-label="남서울대학교 홈페이지 (새 탭)" title="남서울대학교">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="m3 9 9-6 9 6H3ZM5 12v6m5-6v6m4-6v6m5-6v6M3 21h18" />
        </svg>
      </a>
    </S.ExternalLinks>
  );
}

export default function Footer({ compact = false }: { compact?: boolean }) {
  return (
    <S.Footer>
      <S.Inner>
        <S.Top $compact={compact}>
          {compact && <a href="/" aria-label="REVERSE 홈"><SiteWordmark>REVERSE</SiteWordmark></a>}
          <p>Copyright © REVERSE. All rights reserved.</p>
          <OfficialLinks />
        </S.Top>
        {!compact && (
          <S.Body>
            <div>
              <S.Credit>
                Made with <span aria-label="love" role="img">♥</span> by{" "}
                <a href="/" aria-label="REVERSE 홈"><SiteWordmark>REVERSE</SiteWordmark></a>
              </S.Credit>
              <p>남서울대학교 컴퓨터소프트웨어학과 개발 동아리</p>
              <S.Nav aria-label="푸터 메뉴">
                {footerMenus.map(({ href, label }) => (
                  <a key={href} href={href}>{label}</a>
                ))}
              </S.Nav>
            </div>
            <S.Contacts aria-label="운영진 연락처">
              {clubContacts.map(({ role, name, phone }) => (
                <div key={role}>
                  <strong>{role}</strong>
                  <a href={`tel:${phone}`}>{name} <span>{phone}</span></a>
                </div>
              ))}
            </S.Contacts>
          </S.Body>
        )}
      </S.Inner>
    </S.Footer>
  );
}
