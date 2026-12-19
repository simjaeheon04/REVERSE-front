import type { BoardPostListItem } from "../../services/boardApi";
import { getImageKind } from "../../pages/BoardDetailPage/boardImage";
import { formatPostDate, getAuthor, getPostId, toBoardPostDetailFallback } from "./boardListUtils";
import * as S from "./BoardSection.styles";

type BoardPostRowProps = { post: BoardPostListItem; category: string };

export default function BoardPostRow({ post, category }: BoardPostRowProps) {
  const excerpt = post.content?.trim().slice(0, 160);
  const thumbnail = post.imageUrls.find((url) => getImageKind(url) === "image" &&
    (window.location.protocol !== "https:" || url.startsWith("https:")));

  return (
    <S.PostItem>
      <S.PostLink
        aria-label={`${post.isPinned ? "고정 " : ""}${category} · ${post.title || "제목 없음"}`}
        to={`/board/${getPostId(post)}?boardId=${post.boardId ?? ""}`}
        state={{ boardPostFallback: toBoardPostDetailFallback(post) }}
      >
        <S.PostCopy>
          <S.PostCategory>
            {post.isPinned && <S.Pinned>고정</S.Pinned>}
            {category}
          </S.PostCategory>
          <S.PostTitle>{post.title || "제목 없음"}</S.PostTitle>
          {excerpt && <S.Excerpt>{excerpt}</S.Excerpt>}
          <S.Meta>
            <span>{getAuthor(post)}</span>
            <time dateTime={post.createdAt || undefined}>{formatPostDate(post.createdAt)}</time>
            {post.commentCount > 0 && <span>댓글 {post.commentCount}</span>}
            {typeof post.viewCount === "number" && <span>조회 {post.viewCount.toLocaleString()}</span>}
          </S.Meta>
        </S.PostCopy>
        {thumbnail && (
          <S.Thumbnail key={thumbnail} src={thumbnail} alt="" loading="lazy" referrerPolicy="no-referrer"
            onError={(event) => { event.currentTarget.hidden = true; }} />
        )}
      </S.PostLink>
    </S.PostItem>
  );
}
