import type { ShowcaseProject } from "../../../hooks/useHomeContent";
import path from "./art/path.jpg";
import tempo from "./art/tempo.jpg";
import grove from "./art/grove.jpg";
import frame from "./art/frame.jpg";
import vinyl from "./art/vinyl.jpg";
import codeflow from "./art/codeflow.svg";

export const previewProjects: ShowcaseProject[] = [
  {
    projectId: null,
    projectName: "Frame",
    platform: "APP",
    photoUrl: frame,
    description: "여행 사진을 날짜별로 모아 두는 포토 다이어리",
    goal: "사진을 찍은 날짜에 맞춰 여행 일정을 정리하고, 기억에 남은 순간에 짧은 글을 덧붙여 한 권의 여행기를 만듭니다.",
  },
  {
    projectId: null,
    projectName: "Vinyl Room",
    platform: "WEB",
    photoUrl: vinyl,
    description: "취향에 맞는 레코드를 발견하는 온라인 음반장",
    goal: "앨범 커버를 넘기며 음악을 미리 듣고, 좋아하는 음반을 모아 나만의 컬렉션을 만듭니다.",
  },
  {
    projectId: null,
    projectName: "Campus Path",
    platform: "APP",
    photoUrl: path,
    description: "강의실까지 가장 빠른 길을 찾는 캠퍼스 지도",
    goal: "시간표에서 다음 수업을 선택하면 현재 위치에서 강의동 입구까지의 경로와 예상 도착 시간을 보여줍니다.",
  },
  {
    projectId: null,
    projectName: "Tempo",
    platform: "WEB",
    photoUrl: tempo,
    description: "개발팀의 작업과 일정을 한눈에 보는 협업 보드",
    goal: "팀원이 맡은 이슈와 코드 리뷰 진행 상황을 모아 이번 주에 마칠 작업을 함께 정리합니다.",
  },
  {
    projectId: null,
    projectName: "Grove",
    platform: "APP",
    photoUrl: grove,
    description: "집중한 시간만큼 나만의 숲을 키우는 타이머",
    goal: "집중 세션을 마칠 때마다 작은 나무가 자랍니다. 하루씩 쌓이는 숲을 보며 공부 습관을 돌아볼 수 있어요.",
  },
  {
    projectId: null,
    projectName: "CodeFlow",
    platform: "WEB",
    photoUrl: codeflow,
    description: "API 명세 변경 추적 서비스",
    goal: "두 버전의 API 명세를 비교해 추가되거나 사라진 항목과 응답 형식의 변화를 보여줍니다.",
  },
];
