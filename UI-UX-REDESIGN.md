# REVERSE UI/UX 리디자인

기존 프론트는 React, TypeScript, React Router, styled-components, Zustand, Axios를 사용한다. 사용자·인증·관리자 경로와 권한 가드를 바탕으로 화면을 개편했다. 이전 버전의 주요 문제는 작은 화면의 헤더 탐색, 기능 화면마다 달랐던 정보 위계, 여러 일정을 놓치는 월간 보기, 기사와 모집 공고의 메타데이터 부족이었다.

## 디자인 결정

홈과 커뮤니티에 하늘색, 화이트, 네이비를 공통으로 사용한다. 하늘색은 히어로와 선택 표시를 강조하고 밝은 바탕에는 네이비 본문과 짙은 파란색 링크를 사용한다.

| 역할 | 공통 색상 |
| --- | --- |
| 배경 | `#F8FBFF` |
| 패널 / 보조 배경 | `#FFFFFF` / `#EAF3FC` |
| 구분선 | `#D7E4EF` |
| 본문 / 보조 텍스트 | `#193655` / `#516980` |
| 포인트 / 링크 | `#87CEEB` / `#12669F` |

`src/styles/sitePalette.ts`에서 색상과 최대 폭, 유동 여백, 간격, 기본 컨트롤 높이(40px), 모서리(8px)를 공유한다. `src/styles/globalStyle.ts`에서 키보드 포커스와 타이포그래피를 정리했다. Pretendard·Geist·Inter는 설치된 경우 우선 사용하며, 기존 한글 및 시스템 글꼴로 대체한다.

## 레퍼런스에서 가져온 요소

- 첫 화면에는 동아리명과 프로젝트·모집 링크를 배치한다. SVG 키패드는 포인터와 스크롤에 반응하며 동작 줄이기 설정에서는 고정된다.
- About의 활동 사진은 배너 API에서 가져온다. Projects는 공개 프로젝트 최대 3건과 상세 링크를 먼저 보여주고, 프로젝트가 비어 있으면 동아리 활동 API의 소개 목록을 표시한다. 프로젝트 사진과 활동 썸네일은 등록된 이미지를 우선 사용한다. 이미지가 없거나 로드에 실패하면 활동에 맞춰 노트북, 블록, 책 일러스트를 표시한다.
- Our Team은 공개 설정된 운영진을 지정된 순서로 배치한다. 사진이 없거나 불러오지 못하면 파스텔톤 기본 아바타를 표시한다.
- [KUCC 피드](https://kucc.co.kr/community/feed)와 [미디어관](https://kucc.co.kr/community/media)을 참고해 검색과 첨부 미리보기를 배치했다. 게시판 상단은 제목, 검색, 글쓰기를 중심으로 구성한다.
- [Linear](https://linear.app/)의 정보 밀도와 [Notion](https://www.notion.com/ko)의 읽기 순서를 내비게이션, 게시글 본문, 계정 설정의 기준으로 삼았다.
- [YAPP](https://www.yapp.co.kr/)의 동아리 콘텐츠 구조와 [Basement Studio](https://basement.studio/)의 브랜드 중심 첫 화면, [Apple](https://www.apple.com/airpods-pro/)의 챕터 흐름 및 [fullPage.js 탐색 데모](https://alvarotrigo.com/fullPage/examples/navigationV.html)의 위치 표시를 홈에 적용했다. 스크롤은 브라우저의 기본 동작과 데스크톱 근접 스냅으로 구현했다.
- [GitHub Discussions](https://github.com/vercel/next.js/discussions)와 [DEV](https://dev.to/)의 빠르게 읽히는 제목과 메타데이터, [Linear Changelog](https://linear.app/changelog)와 [Vercel Changelog](https://vercel.com/changelog)의 날짜 중심 목록을 게시판과 공지에 참고했다.
- [Notion Calendar](https://www.notion.com/product/calendar)와 [Luma](https://luma.com/discover)의 월간 보기와 일정 읽기 패턴, [GeekNews](https://news.hada.io/)와 [TechCrunch](https://techcrunch.com/)의 출처 및 기사 위계를 일정과 기술 뉴스에 반영했다.
- [링커리어](https://linkareer.com/)와 [원티드](https://www.wanted.co.kr/)에서 공고의 상태·기간·지원 동작을 빠르게 구분하는 방식을 참고했다. [GitHub](https://github.com/login)와 [Vercel](https://vercel.com/login)의 폼 집중 구조는 로그인과 가입 화면에 참고했다.
- [Radix UI](https://www.radix-ui.com/)와 [shadcn/ui](https://ui.shadcn.com/)는 컴포넌트의 상태와 포커스 구조를 참고했다. 패키지는 추가하거나 제거하지 않았다.

웹 도구에서 배포 REVERSE와 Get It Club은 접근할 수 없었다. SOPT, Waffle Studio, Active Theory, Linear 로그인, Notion 로그인, Framer 로그인은 확인 가능한 텍스트가 없거나 제한적이었다. Google Calendar는 로그인으로, daily.dev 앱은 소개 페이지로 이동했다. 접근 가능한 레퍼런스도 공개 문서 구조 중심으로 확인했으며, 실제 애니메이션 재생이나 로그인 이후 화면까지 확인한 것은 아니다.

## 적용 화면

| 화면 | 결과 | 주요 소스 |
| --- | --- | --- |
| 공통 | 경로 활성 표시, 모바일 메뉴, 키보드 탐색과 Escape 닫기, 실제 로그인 상태 및 관리자 메뉴 | `src/components/common/header/Header.tsx`, `src/styles/sitePalette.ts` |
| 홈 | 타이포그래피와 개발 기호를 새긴 키패드, About 사진 갤러리, 현재 위치와 스크롤 진행 표시, 데스크톱 근접 스냅, 프로젝트·운영진 순차 등장 | `src/pages/HomePage/HomeChapters.tsx`, `src/components/home/` |
| 로그인·가입 | 중앙 폼, 단순한 배경, 입력 오류와 전환 효과 | `src/components/auth/AccountEntry/` |
| 게시판 | 글 요약과 첨부 썸네일, 검색·카테고리·페이지 탐색, 실제 값이 있는 댓글·조회수·고정 표시 | `src/components/board/BoardSection.tsx` |
| 상세·작성 | 작성자에게 수정·삭제 진입점 표시, 삭제 확인, 이미지와 일반 첨부 구분, 작성 중 이미지 미리보기와 원본 링크 | `src/pages/BoardDetailPage/`, `src/pages/BoardWritePage/` |
| 공지 | 날짜 중심의 목록, 목록 응답에 값이 있는 중요 공지 우선 배치, 키보드로 닫을 수 있는 상세 팝업 | `src/components/notice/NoticeSection.tsx`, `src/components/common/ReadDialog/ReadDialog.tsx` |
| 캘린더 | 월간 보기, 오늘 이동, 복수·여러 날 일정, 이번 달 예정 목록, 일정 상세 | `src/components/calender/` |
| IT 이슈 | 첫 기사와 후속 목록, 원문 호스트, 썸네일 없는 기사 지원 | `src/pages/ItIssuePage/` |
| 모집 | 실제 공고별 상태, 기간, 마감까지 남은 날짜와 지원 가능한 공고의 신청 동작 | `src/components/recruit/RecruitHeroSection/` |
| 마이페이지 및 기타 | 계정 설정 중심 레이아웃과 기존 화면 내부 활동 탭, 공통 토큰 적용 | `src/pages/MyPage/`, `src/styles/globalStyle.ts` |

백엔드 API 계약·인증·라우팅·환경변수·배포 설정은 이번 리디자인 범위에서 변경하지 않았다. 이미 연결된 댓글, 업로드, 다운로드, 프로필 업데이트와 지원 요청을 재사용했다. API 목록에 없는 정렬 옵션, 전역 고정 공지 재조회, 뉴스 요약·게시일·태그, 모집 유형, 소셜 로그인은 표시하지 않았다. 고정 공지 순서는 현재 서버 페이지에 포함된 항목에 적용된다.

## 검증과 남은 작업

- TypeScript 및 Vite 빌드를 통과했다. 번들 크기 및 로그인 스토어의 정적·동적 import 관련 경고는 남아 있다.
- ESLint는 오류 0건이다. 기존 관리자 페이지의 Hook 의존성 경고 4건이 남아 있다.
- 로컬 진입 경로 15개와 공개 조회 API 7개에서 HTTP 200을 확인했다. 비로그인 게시판 API는 401을 반환했다. HTML 진입점 테스트는 페이지 렌더링 또는 로그인 통과를 검증하지 않는다.
- 후속 검증에서는 로컬 Playwright와 Chromium으로 1440×900, 834×1112, 390×844에서 홈·로그인·가입·공지·캘린더·뉴스·모집을 직접 열었다. 화면 폭과 이미지 로드를 확인하고 스크린샷을 검토했다. 로그인 정보 없이 조회 가능한 화면은 기존 API를 사용했다.
- 헤더의 키보드 열기·닫기와 포커스 복귀, 홈 목차와 스크롤 연동, 움직임 줄이기 설정, 캘린더 월 이동과 오늘 버튼을 확인했다. 공개 화면을 다시 실행했을 때 React 콘솔 오류와 브라우저 실행 예외는 없었다.
- 별도 브라우저 컨텍스트에서 모든 API 요청을 가로채 이메일 인증·가입, 로그인 오류 및 성공, 비밀번호 표시, 작성자 권한, 게시글 작성·수정·삭제, 이미지와 파일 첨부·확대·다운로드, 댓글 등록, 여러 날 일정, 중요 공지, 모집 면접 선택·확인·제출 완료를 검증했다. 테스트 응답만 사용했으며 실제 인증 서버 결과나 파일 저장소 쓰기를 검증한 것은 아니다.
- 검증 중 실제 규정 응답의 `termsId`를 프론트의 `id`로 정규화해 목록 렌더링 경고를 해결했다. 모집 제출 확인은 공통 다이얼로그를 적용하고 버튼 대비와 키보드 취소를 고쳤다. 지원서 입력값이 브라우저 콘솔에 출력되는 로그도 제거했다.
- 실제 계정을 사용한 로그인·가입과 운영 서버에서의 게시글·첨부·지원서 저장은 미검증 상태다. Firefox와 Safari, 실기기, 스크린리더와 전체 WCAG 항목도 별도 검증이 필요하다.
