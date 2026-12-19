import type { AdminBoard, BoardPostDetail, BoardPostListItem } from "../../services/boardApi";

export type BoardSearchField = "title" | "content" | "author";
export type BoardSearchQuery = { field: BoardSearchField; keyword: string };

export const getPostId = (post: BoardPostListItem) => post.postId || post.id;
export const getAuthor = (post: BoardPostListItem) =>
  post.author || post.authorName || post.writerName || post.nickname || post.userId || "익명 회원";

export const formatPostDate = (value: string) => value ? value.slice(0, 10).replaceAll("-", ".") : "—";

export function matchesBoardSearch(post: BoardPostListItem, query: BoardSearchQuery) {
  const keyword = query.keyword.trim().toLowerCase();
  if (!keyword) return true;
  const value = query.field === "title" ? post.title : query.field === "content" ? post.content ?? "" : getAuthor(post);
  return value.toLowerCase().includes(keyword);
}

export function getPostCategory(post: BoardPostListItem, boards: AdminBoard[]) {
  const board = boards.find((item) => item.boardId === post.boardId);
  if (board) return board.boardName;
  const category = post.category?.trim() || post.boardType || "";
  const labels: Record<string, string> = { FREE: "자유 게시판", ACTIVITY: "동아리활동", INFO: "정보 공유", TRADE: "거래", QNA: "질문" };
  return labels[category] || category || "게시글";
}

export function getBoardPageNumbers(current: number, total: number) {
  const count = Math.min(5, total);
  const start = Math.max(1, Math.min(current - 2, total - count + 1));
  return Array.from({ length: count }, (_, index) => start + index);
}

export const toBoardPostDetailFallback = (post: BoardPostListItem): BoardPostDetail => ({
  id: getPostId(post),
  boardId: post.boardId,
  category: post.category,
  title: post.title,
  content: post.content ?? "",
  userId: getAuthor(post),
  createdAt: post.createdAt,
  modifiedAt: null,
  commentCount: post.commentCount,
  likeCount: post.likeCount,
  imageUrls: post.imageUrls,
});
