import Footer from "../../components/common/footer/Footer";
import useBoardDetail from "../../hooks/useBoardDetail";
import BoardComments from "./BoardComments";
import BoardPostContent from "./BoardPostContent";
import { formatPostDate } from "./boardDetailUtils";
import * as S from "./BoardDetailPage.styles";
import { useParams } from "react-router-dom";
import { useState } from "react";
import ReadDialog from "../../components/common/ReadDialog/ReadDialog";

export default function BoardDetailPage() {
  const { postId } = useParams();
  return <BoardDetailScreen key={postId} />;
}

function BoardDetailScreen() {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const detail = useBoardDetail();
  const { post, currentUserId, isLoading, isCommentsLoading, errorMessage,
    commentMessage, commentDraft, setCommentDraft, isCommentSubmitting,
    isLikeSubmitting, isLiked, handleToggleLike, handleSubmitComment, handleDownloadFiles } = detail;

  return (
    <>
      <S.Page>
        <S.Inner>
          <S.BackLink to="/board">← 게시판으로</S.BackLink>
          {isLoading ? (
            <S.EmptyState role="status">게시글을 불러오는 중입니다.</S.EmptyState>
          ) : post ? (
            <>
              <S.Article>
                <S.PostHeader>
                  {post.category ? <S.Category>{post.category}</S.Category> : null}
                  <S.Title>{post.title}</S.Title>
                  <S.AuthorBlock>
                    <S.Avatar aria-hidden="true">{post.userId.slice(0, 1).toUpperCase()}</S.Avatar>
                    <S.AuthorInfo>
                      <S.AuthorName>{post.userId}</S.AuthorName>
                      <S.DateText dateTime={post.createdAt}>{formatPostDate(post.createdAt)}</S.DateText>
                    </S.AuthorInfo>
                  </S.AuthorBlock>
                  {detail.canManagePost && <S.OwnerActions aria-label="게시글 관리">
                    <S.BackLink to={`/board/write?mode=edit&postId=${post.id}`}>수정</S.BackLink>
                    <S.LikeButton type="button" aria-haspopup="dialog" onClick={() => setConfirmDelete(true)}>삭제</S.LikeButton>
                  </S.OwnerActions>}
                </S.PostHeader>
                <S.BodyBox>
                  <BoardPostContent content={post.content} imageUrls={post.imageUrls} onDownload={detail.downloadFile} />
                </S.BodyBox>
                <S.ActionBar>
                  <S.LikeButton type="button" onClick={() => void handleToggleLike()}
                    disabled={isLikeSubmitting} aria-pressed={isLiked ?? undefined} aria-label={`좋아요 ${post.likeCount}개`}>
                    <S.Icon viewBox="0 0 24 24" aria-hidden="true" style={isLiked ? { fill: "currentColor" } : undefined}>
                      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
                    </S.Icon>
                    좋아요 <span>{post.likeCount}</span>
                  </S.LikeButton>
                  <S.CommentLink href="#post-comments">
                    <S.Icon viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5Z" /></S.Icon>
                    댓글 <span>{post.commentCount}</span>
                  </S.CommentLink>
                  {post.imageUrls.length ? <S.DownloadButton type="button" onClick={handleDownloadFiles}>첨부파일 전체 다운로드</S.DownloadButton> : null}
                </S.ActionBar>
              </S.Article>
              <S.CommentSection id="post-comments" aria-labelledby="post-comments-title">
                <S.CommentHeader id="post-comments-title">댓글 <span>{post.commentCount}</span></S.CommentHeader>
                {commentMessage ? <S.CommentMessage role="status">{commentMessage}</S.CommentMessage> : null}
                <S.CommentList aria-busy={isCommentsLoading}>
                  {isCommentsLoading ? <S.CommentEmptyText>댓글을 불러오는 중입니다.</S.CommentEmptyText>
                    : detail.comments.length ? <BoardComments {...detail} />
                    : <S.CommentEmptyText>아직 등록된 댓글이 없습니다.</S.CommentEmptyText>}
                </S.CommentList>
                <S.CommentComposer as="form" onSubmit={(event) => { event.preventDefault(); void handleSubmitComment(); }}>
                  <S.Avatar aria-hidden="true">{(currentUserId ?? "R").slice(0, 1).toUpperCase()}</S.Avatar>
                  <S.ComposeMain>
                    <S.ComposerInput $isMainComposer aria-label="댓글 내용" value={commentDraft}
                      disabled={isCommentSubmitting} onChange={(event) => setCommentDraft(event.target.value)} placeholder="댓글을 남겨주세요." />
                    <S.ComposerActions>
                      <S.ComposerCancelButton type="button" onClick={() => setCommentDraft("")} disabled={isCommentSubmitting}>취소</S.ComposerCancelButton>
                      <S.ComposerSubmitButton type="submit" disabled={isCommentSubmitting || !commentDraft.trim()}>{isCommentSubmitting ? "등록 중..." : "댓글 등록"}</S.ComposerSubmitButton>
                    </S.ComposerActions>
                  </S.ComposeMain>
                </S.CommentComposer>
              </S.CommentSection>
            </>
          ) : <S.EmptyState role="status">{errorMessage || "해당 게시글을 찾을 수 없습니다."}</S.EmptyState>}
        </S.Inner>
      </S.Page>
      <Footer />
      {confirmDelete && post && detail.canManagePost && (
        <ReadDialog title="게시글을 삭제할까요?" onClose={() => { if (!detail.isDeletingPost) setConfirmDelete(false); }}>
          <p>삭제한 게시글은 복구할 수 없습니다.</p>
          {detail.postActionError && <S.CommentMessage role="alert">{detail.postActionError}</S.CommentMessage>}
          <S.ComposerActions>
            <S.ComposerCancelButton type="button" disabled={detail.isDeletingPost} onClick={() => setConfirmDelete(false)}>취소</S.ComposerCancelButton>
            <S.DeleteConfirmButton type="button" disabled={detail.isDeletingPost} onClick={() => void detail.handleDeletePost()}>
              {detail.isDeletingPost ? "삭제 중…" : "삭제"}
            </S.DeleteConfirmButton>
          </S.ComposerActions>
        </ReadDialog>
      )}
    </>
  );
}
