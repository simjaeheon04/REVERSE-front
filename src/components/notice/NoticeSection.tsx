import { AxiosError } from "axios";
import { useEffect, useRef, useState } from "react";
import CommunityHeading from "../board/CommunityHeading";
import ReadDialog from "../common/ReadDialog/ReadDialog";
import { formatPostDate, getBoardPageNumbers } from "../board/boardListUtils";
import * as S from "./NoticeSection.styles";
import {
  getNoticeDetail,
  getNoticeList,
  type NoticeDetail,
  type NoticeListItem,
} from "../../services/noticeApi";

const getNoticeErrorMessage = (error: unknown, notice?: NoticeListItem) => {
  if (error instanceof AxiosError) {
    if (error.response?.status === 401) {
      return "로그인이 필요합니다. 다시 로그인해 주세요.";
    }

    if (error.response?.status === 403) {
      return notice?.isExternal
        ? "공지사항 접근 권한이 없습니다."
        : "내부 공지는 로그인 후 확인할 수 있습니다.";
    }
  }

  return "공지사항 상세를 불러오지 못했습니다.";
};

export default function NoticeSection() {
  const [noticePage, setNoticePage] = useState<{
    content: NoticeListItem[];
    totalPages: number;
    totalElements: number;
    number: number;
    size: number;
  }>({
    content: [],
    totalPages: 0,
    totalElements: 0,
    number: 0,
    size: 6,
  });
  const [selectedNotice, setSelectedNotice] = useState<NoticeDetail | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [knownCategories, setKnownCategories] = useState<string[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [detailError, setDetailError] = useState("");
  const [loadingDetail, setLoadingDetail] = useState<number | null>(null);
  const request = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const loadNotices = async () => {
      try {
        setIsLoadingList(true);
        setErrorMessage("");
        const result = await getNoticeList({
          category: selectedCategory || undefined,
          page: currentPage,
        });

        const categories = Array.from(
          new Set(result.content.map((notice) => notice.category).filter((category) => category && category !== "전체"))
        );

        if (cancelled) return;
        setNoticePage(result);
        setKnownCategories((prev) => Array.from(new Set([...prev, ...categories])));
      } catch (error) {
        if (cancelled) return;
        console.error("[notice/list] failed", error);
        setNoticePage({
          content: [],
          totalPages: 0,
          totalElements: 0,
          number: currentPage,
          size: 6,
        });
        setErrorMessage("공지사항 목록을 불러오지 못했습니다.");
      } finally {
        if (!cancelled) setIsLoadingList(false);
      }
    };

    void loadNotices();
    return () => { cancelled = true; };
  }, [currentPage, selectedCategory]);

  const changePage = (page: number, category = selectedCategory) => {
    request.current += 1;
    setLoadingDetail(null);
    setDetailError("");
    setSelectedCategory(category);
    setCurrentPage(page);
  };

  const openNotice = async (notice: NoticeListItem) => {
    const token = ++request.current;
    setLoadingDetail(notice.id);
    setDetailError("");
    try {
      const detail = await getNoticeDetail(notice.id, { requiresAuth: !notice.isExternal });
      if (request.current === token) setSelectedNotice(detail);
    } catch (error) {
      if (request.current === token) setDetailError(getNoticeErrorMessage(error, notice));
    } finally {
      if (request.current === token) setLoadingDetail(null);
    }
  };

  const rows = [...noticePage.content].sort((a, b) =>
    Number(!!b.isPinned) - Number(!!a.isPinned) || b.createdAt.localeCompare(a.createdAt));
  const pages = getBoardPageNumbers(currentPage + 1, noticePage.totalPages);

  return (
    <main>
      <S.Page>
        <CommunityHeading title="공지사항" />
        <S.Filters role="group" aria-label="공지 분류">
          {["", ...knownCategories].map((category) => (
            <S.Filter key={category} type="button" aria-pressed={selectedCategory === category}
              onClick={() => changePage(0, category)}>{category || "전체"}</S.Filter>
          ))}
        </S.Filters>
        {detailError && <S.State role="alert">{detailError}</S.State>}
        {loadingDetail !== null && <S.State role="status">공지 상세를 불러오는 중입니다.</S.State>}
        <S.List aria-busy={isLoadingList}>
          {isLoadingList ? <li><S.State role="status">공지사항을 불러오는 중입니다.</S.State></li>
            : errorMessage ? <li><S.State role="alert">{errorMessage}</S.State></li>
            : !rows.length ? <li><S.State>등록된 공지사항이 없습니다.</S.State></li>
            : rows.map((notice) => <li key={notice.id}>
              <S.Row type="button" aria-haspopup="dialog" onClick={() => void openNotice(notice)}>
                <time dateTime={notice.createdAt || undefined}>{formatPostDate(notice.createdAt)}</time>
                <span>
                  <S.Meta>{notice.isPinned && <strong>중요</strong>}{notice.category}</S.Meta>
                  <S.Title>{notice.title}</S.Title>
                </span>
                <span aria-hidden="true">›</span>
              </S.Row>
            </li>)}
        </S.List>
        {!isLoadingList && !errorMessage && noticePage.totalPages > 1 && (
          <S.Pagination aria-label="공지 페이지">
            <S.Control type="button" disabled={currentPage === 0} onClick={() => changePage(currentPage - 1)}>이전</S.Control>
            {pages.map((page) => <S.Control key={page} type="button" aria-current={currentPage === page - 1 ? "page" : undefined}
              onClick={() => changePage(page - 1)}>{page}</S.Control>)}
            <S.Control type="button" disabled={currentPage >= noticePage.totalPages - 1} onClick={() => changePage(currentPage + 1)}>다음</S.Control>
          </S.Pagination>
        )}
        {selectedNotice && <ReadDialog title={selectedNotice.title} onClose={() => setSelectedNotice(null)}>
          <S.Meta>{[selectedNotice.category, selectedNotice.userId, formatPostDate(selectedNotice.createdAt)].filter(Boolean).join(" · ")}</S.Meta>
          <S.Content>{selectedNotice.content}</S.Content>
          <S.Images>{selectedNotice.imageUrls.map((url) => <img key={url} src={url} alt="공지 첨부 이미지" />)}</S.Images>
        </ReadDialog>}
      </S.Page>
    </main>
  );
}
