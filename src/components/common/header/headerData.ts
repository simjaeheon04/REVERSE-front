import type { HeaderMenuItem } from "./Header.types";

export const aboutLinks = [
  { label: "운영진 소개", path: "/about/team" },
  { label: "동아리 운영규정", path: "/about/guidelines" },
];

export const headerMenus: HeaderMenuItem[] = [
  {
    label: "About Us",
    items: aboutLinks,
  },
  {
    label: "프로젝트",
    items: [
      { label: "프로젝트 소개", path: "/project" },
      { label: "스터디", path: "/study" },
    ],
  },
  {
    label: "커뮤니티",
    items: [
      { label: "공지사항", path: "/notice" },
      { label: "게시판", path: "/board" },
      { label: "IT 이슈", path: "/it-issue" },
    ],
  },
  { label: "캘린더", path: "/calendar" },
  { label: "모집", path: "/recruit" },
];
