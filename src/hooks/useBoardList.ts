import { useEffect, useState } from "react";
import { getAllBoardPosts, getBoardCategories, getBoardErrorMessage, getMultiBoardPosts, type AdminBoard, type BoardPostListItem } from "../services/boardApi";
import { getPostId, matchesBoardSearch, type BoardSearchQuery } from "../components/board/boardListUtils";

const SEARCH_PAGE_SIZE = 10;
type BoardListState = {
  key: string;
  posts: BoardPostListItem[];
  totalCount: number;
  totalPages: number;
  error: string;
};

export function useBoardList(boardId: number | null, page: number, query: BoardSearchQuery) {
  const [boards, setBoards] = useState<AdminBoard[]>([]);
  const [isLoadingBoards, setIsLoadingBoards] = useState(true);
  const [categoryError, setCategoryError] = useState("");
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState<BoardListState | null>(null);
  const isSearching = Boolean(query.keyword.trim());
  const requestedPage = isSearching ? 0 : page - 1;
  const requestKey = JSON.stringify([boardId, requestedPage, query.field, query.keyword, revision]);

  useEffect(() => {
    let cancelled = false;
    void getBoardCategories()
      .then((result) => { if (!cancelled) setBoards(result); })
      .catch((error: unknown) => {
        if (!cancelled) setCategoryError(getBoardErrorMessage(error, "게시판 분류를 불러오지 못했습니다."));
      })
      .finally(() => { if (!cancelled) setIsLoadingBoards(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const fetchPage = (pageNumber: number) => boardId === null
      ? getAllBoardPosts(pageNumber)
      : getMultiBoardPosts(boardId, { page: pageNumber });

    const load = async () => {
      try {
        const first = await fetchPage(requestedPage);
        let posts = first.content;
        let totalCount = first.totalElements;
        let totalPages = Math.max(1, first.totalPages);
        if (isSearching) {
          const allPosts = [...posts];
          for (let index = 1; index < first.totalPages; index += 1) {
            if (cancelled) return;
            const result = await fetchPage(index);
            allPosts.push(...result.content);
          }
          posts = [...new Map(allPosts.map((post) => [getPostId(post), post])).values()]
            .filter((post) => matchesBoardSearch(post, query));
          totalCount = posts.length;
          totalPages = Math.max(1, Math.ceil(totalCount / SEARCH_PAGE_SIZE));
        }
        if (!cancelled) setState({ key: requestKey, posts, totalCount, totalPages, error: "" });
      } catch (error) {
        if (!cancelled) setState({ key: requestKey, posts: [], totalCount: 0, totalPages: 1, error: getBoardErrorMessage(error, "게시글 목록을 불러오지 못했습니다.") });
      }
    };
    void load();
    return () => { cancelled = true; };
  }, [boardId, requestedPage, query, isSearching, requestKey]);

  const isLoading = state?.key !== requestKey;
  const visibleState = isLoading ? null : state;
  const posts = visibleState?.posts ?? [];
  return {
    boards, isLoadingBoards, categoryError, isLoading,
    posts: isSearching ? posts.slice((page - 1) * SEARCH_PAGE_SIZE, page * SEARCH_PAGE_SIZE) : posts,
    totalCount: visibleState?.totalCount ?? 0,
    totalPages: visibleState?.totalPages ?? 1,
    error: visibleState?.error ?? "",
    reload: () => setRevision((value) => value + 1),
  };
}
