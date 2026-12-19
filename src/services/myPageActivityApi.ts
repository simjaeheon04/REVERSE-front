import { getMyBoardPosts } from "./boardApi";
import { getProjects } from "./projectAPI";
import { getStudies } from "./studyApi";
import { getMyVotes } from "./voteApi";

export type MyActivityTab = "votes" | "posts" | "projects" | "studies";
export type MyActivityItem = {
  id: number;
  title: string;
  description: string;
  status?: string;
  date?: string;
};

type ActivityPage<T> = { content: T[]; totalPages: number };

async function readAllPages<T>(fetchPage: (page: number) => Promise<ActivityPage<T>>) {
  const firstPage = await fetchPage(0);
  const items = [...firstPage.content];
  for (let page = 1; page < firstPage.totalPages; page += 1) {
    const result = await fetchPage(page);
    items.push(...result.content);
  }
  return items;
}

const statusLabel = (status: string) => {
  switch (status) {
    case "PENDING": return "모집 중";
    case "ACTIVE": return "진행 중";
    case "INACTIVE": return "비활성";
    case "CLOSED": return "종료";
    default: return status || "상태 미등록";
  }
};

export async function getMyPageActivities(tab: MyActivityTab, userId: string): Promise<MyActivityItem[]> {
  let items: MyActivityItem[];
  switch (tab) {
    case "votes": {
      const votes = await getMyVotes(userId);
      items = votes.map((vote) => ({
        id: vote.voteId,
        title: vote.title || "제목 없음",
        description: `${vote.optionCount}개 항목 · ${vote.totalVoteCount}명 참여`,
        status: vote.isClosed ? "종료" : "진행 중",
        date: vote.createdDate,
      }));
      break;
    }
    case "posts": {
      const posts = await readAllPages((page) => getMyBoardPosts(page, 50));
      items = posts.map((post) => ({
        id: post.id,
        title: post.title || "제목 없음",
        description: `${post.category || "게시글"} · 댓글 ${post.commentCount} · 좋아요 ${post.likeCount}`,
        date: post.createdAt,
      }));
      break;
    }
    case "projects": {
      const projects = await readAllPages((page) => getProjects({ page, size: 50 }));
      items = projects.filter((project) => project.leaderId === userId).map((project) => ({
        id: project.projectId,
        title: project.projectName || "이름 없는 프로젝트",
        description: project.description || project.goal || "프로젝트 소개가 없습니다.",
        status: statusLabel(project.status),
      }));
      break;
    }
    case "studies": {
      const studies = await readAllPages((page) => getStudies({ page }));
      items = studies.filter((study) => study.leaderId === userId).map((study) => ({
        id: study.studyId,
        title: study.studyName || "이름 없는 스터디",
        description: [study.language, study.techStack].filter(Boolean).join(" · ") || study.description || "스터디 소개가 없습니다.",
        status: statusLabel(study.status ?? ""),
        date: study.createdDate,
      }));
      break;
    }
  }
  return [...new Map(items.map((item) => [item.id, item])).values()];
}
