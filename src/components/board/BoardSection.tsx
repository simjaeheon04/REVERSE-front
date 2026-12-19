import { useState } from "react";
import CommunityHeading from "./CommunityHeading";
import BoardPostRow from "./BoardPostRow";
import { useBoardList } from "../../hooks/useBoardList";
import { useLoginRequiredNavigation } from "../../hooks/useLoginRequiredNavigation";
import LoginRequiredModal from "../common/LoginRequiredModal/LoginRequiredModal";
import {
  getBoardPageNumbers, getPostCategory, getPostId,
  type BoardSearchField, type BoardSearchQuery,
} from "./boardListUtils";
import * as S from "./BoardSection.styles";

const searchFields: Array<{ value: BoardSearchField; label: string }> = [
  { value: "title", label: "제목" },
  { value: "author", label: "작성자" },
  { value: "content", label: "내용" },
];

export default function BoardSection() {
  const { isLoginRequiredOpen, moveToLogin, navigateWithAuth } = useLoginRequiredNavigation();
  const [activeBoardId, setActiveBoardId] = useState<number | null>(null);
  const [searchField, setSearchField] = useState<BoardSearchField>("title");
  const [keyword, setKeyword] = useState("");
  const [query, setQuery] = useState<BoardSearchQuery>({ field: "title", keyword: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const { boards, isLoadingBoards, categoryError, posts, totalCount, totalPages, isLoading, error, reload } = useBoardList(activeBoardId, currentPage, query);
  const pages = getBoardPageNumbers(currentPage, totalPages);
  const visiblePosts = [...posts].sort((a, b) => Number(!!b.isPinned) - Number(!!a.isPinned));
  const changeBoard = (id: number | null) => { setActiveBoardId(id); setCurrentPage(1); };

  return (
    <>
      <S.Page>
        <S.Section>
          <S.Toolbar>
            <S.TitleGroup>
              <CommunityHeading title="게시판" />
              <S.Count aria-live="polite">{isLoading ? "목록을 불러오는 중" : error ? "게시글 목록" : `게시글 ${totalCount.toLocaleString()}개`}</S.Count>
            </S.TitleGroup>
            <S.SearchArea role="search" onSubmit={(event) => {
              event.preventDefault();
              setQuery({ field: searchField, keyword: keyword.trim() });
              setCurrentPage(1);
            }}>
              <S.Select value={searchField} onChange={(event) => setSearchField(event.target.value as BoardSearchField)} aria-label="검색 기준">
                {searchFields.map((field) => <option key={field.value} value={field.value}>{field.label}</option>)}
              </S.Select>
              <S.SearchBox>
                <S.SearchInput type="search" value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="게시글 검색" aria-label="게시글 검색어" />
                <S.SearchButton type="submit" aria-label="검색">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
                </S.SearchButton>
              </S.SearchBox>
            </S.SearchArea>
            <S.WriteButton type="button" onClick={() => navigateWithAuth("/board/write")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              글쓰기
            </S.WriteButton>
          </S.Toolbar>
          <S.Filters>
            <S.MobileCategory
              aria-label="게시판 분류"
              value={activeBoardId ?? ""}
              onChange={(event) => changeBoard(event.target.value ? Number(event.target.value) : null)}
            >
              <option value="">전체 게시판</option>
              {boards.map((board) => (
                <option key={board.boardId} value={board.boardId}>{board.boardName}</option>
              ))}
            </S.MobileCategory>
            <S.CategoryList role="group" aria-label="게시판 분류">
              <S.CategoryButton type="button" $active={activeBoardId === null} aria-pressed={activeBoardId === null} onClick={() => changeBoard(null)}>전체</S.CategoryButton>
              {boards.map((board) => (
                <S.CategoryButton key={board.boardId} type="button" $active={activeBoardId === board.boardId} aria-pressed={activeBoardId === board.boardId} onClick={() => changeBoard(board.boardId)}>{board.boardName}</S.CategoryButton>
              ))}
            </S.CategoryList>
          </S.Filters>
          {isLoadingBoards && <S.CategoryNote role="status">게시판 분류를 불러오는 중입니다.</S.CategoryNote>}
          {categoryError && <S.CategoryNote role="alert">{categoryError}</S.CategoryNote>}
          <S.Results aria-busy={isLoading}>
            {isLoading ? <S.StatusText role="status">게시글을 불러오는 중입니다.</S.StatusText>
              : error ? <S.StatusText role="alert"><p>{error}</p><S.RetryButton type="button" onClick={reload}>다시 시도</S.RetryButton></S.StatusText>
                : posts.length === 0 ? <S.StatusText>{query.keyword ? "검색 결과가 없습니다." : "등록된 게시글이 없습니다."}</S.StatusText>
                  : <S.PostList>
                    {visiblePosts.map((post) => (
                      <BoardPostRow key={getPostId(post)} post={post} category={getPostCategory(post, boards)} />
                    ))}
                  </S.PostList>}
          </S.Results>
          {!error && totalPages > 1 && (
            <S.Pagination aria-label="게시판 페이지">
              <S.PageNavButton type="button" disabled={isLoading || currentPage <= 1} onClick={() => setCurrentPage((page) => page - 1)} aria-label="이전 페이지">이전</S.PageNavButton>
              {pages[0] > 1 && <><S.PageNumberButton type="button" $active={false} disabled={isLoading} onClick={() => setCurrentPage(1)}>1</S.PageNumberButton>{pages[0] > 2 && <S.PageDots aria-hidden="true">…</S.PageDots>}</>}
              {pages.map((page) => <S.PageNumberButton key={page} type="button" $active={currentPage === page} aria-current={currentPage === page ? "page" : undefined} aria-label={`${page}페이지`} disabled={isLoading} onClick={() => setCurrentPage(page)}>{page}</S.PageNumberButton>)}
              {pages[pages.length - 1] < totalPages && <>{pages[pages.length - 1] < totalPages - 1 && <S.PageDots aria-hidden="true">…</S.PageDots>}<S.PageNumberButton type="button" $active={false} disabled={isLoading} onClick={() => setCurrentPage(totalPages)}>{totalPages}</S.PageNumberButton></>}
              <S.PageNavButton type="button" disabled={isLoading || currentPage >= totalPages} onClick={() => setCurrentPage((page) => page + 1)} aria-label="다음 페이지">다음</S.PageNavButton>
            </S.Pagination>
          )}
        </S.Section>
      </S.Page>
      <LoginRequiredModal isOpen={isLoginRequiredOpen} onConfirm={moveToLogin} />
    </>
  );
}
