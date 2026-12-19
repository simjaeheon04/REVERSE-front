import { Fragment, type ReactNode } from "react";
import type useBoardDetail from "../../hooks/useBoardDetail";
import type { BoardComment } from "../../services/boardApi";
import { formatPostDate } from "./boardDetailUtils";
import * as S from "./BoardDetailPage.styles";

type CommentsProps = Pick<ReturnType<typeof useBoardDetail>,
  "currentUserId" | "comments" | "isCommentSubmitting" | "activeReplyCommentId" |
  "editingCommentId" | "replyDrafts" | "editDrafts" | "setReplyDrafts" |
  "setEditDrafts" | "setActiveReplyCommentId" | "setEditingCommentId" |
  "handleStartEditComment" | "handleUpdateComment" | "handleDeleteComment" | "handleSubmitReply"
>;

export default function BoardComments({ currentUserId, comments, isCommentSubmitting,
  activeReplyCommentId, editingCommentId, replyDrafts, editDrafts, setReplyDrafts,
  setEditDrafts, setActiveReplyCommentId, setEditingCommentId, handleStartEditComment,
  handleUpdateComment, handleDeleteComment, handleSubmitReply }: CommentsProps) {
  const renderCommentList = (items: BoardComment[], depth = 0): ReactNode => {
    return items.map((comment) => {
      const replyDraft = replyDrafts[comment.commentId] ?? "";
      const editDraft = editDrafts[comment.commentId] ?? comment.commentDetail;
      const canManageComment = currentUserId && comment.userId === currentUserId;

      return (
        <Fragment key={comment.commentId}>
          <S.CommentItem $depth={depth}>
            <S.CommentRow>
              <S.CommentAvatar aria-hidden="true">{comment.userId.slice(0, 1).toUpperCase()}</S.CommentAvatar>
              <S.CommentContent>
                <S.CommentMeta>
                  <S.CommentAuthor>{comment.userId}</S.CommentAuthor>
                  <S.CommentDate dateTime={comment.modifiedAt ?? comment.createdAt}>{formatPostDate(comment.modifiedAt ?? comment.createdAt)}{comment.modifiedAt ? " · 수정됨" : ""}</S.CommentDate>
                </S.CommentMeta>
                {editingCommentId === comment.commentId ? (
                  <S.ReplyComposer>
                    <S.ComposerInput
                      value={editDraft}
                      onChange={(event) =>
                        setEditDrafts((prev) => ({
                          ...prev,
                          [comment.commentId]: event.target.value,
                        }))
                      }
                      aria-label="댓글 수정"
                      disabled={isCommentSubmitting}
                      autoFocus
                      placeholder="댓글을 수정해 주세요."
                    />
                    <S.ComposerActions>
                      <S.ComposerCancelButton
                        type="button"
                        onClick={() => setEditingCommentId(null)}
                        disabled={isCommentSubmitting}
                      >
                        취소
                      </S.ComposerCancelButton>
                      <S.ComposerSubmitButton
                        type="button"
                        onClick={() => void handleUpdateComment(comment.commentId)}
                        disabled={isCommentSubmitting || !editDraft.trim()}
                      >
                        수정
                      </S.ComposerSubmitButton>
                    </S.ComposerActions>
                  </S.ReplyComposer>
                ) : (
                  <S.CommentText>{comment.commentDetail}</S.CommentText>
                )}
                <S.CommentActions>
                  <S.CommentActionButton
                    type="button"
                    onClick={() => {
                      setEditingCommentId(null);
                      setActiveReplyCommentId((prev) =>
                        prev === comment.commentId ? null : comment.commentId
                      );
                    }}
                    disabled={isCommentSubmitting}
                  >
                    답글
                  </S.CommentActionButton>
                  {canManageComment ? (
                    <>
                      <S.CommentActionButton
                        type="button"
                        onClick={() => handleStartEditComment(comment)}
                        disabled={isCommentSubmitting}
                      >
                        수정
                      </S.CommentActionButton>
                      <S.CommentActionButton
                        type="button"
                        onClick={() => void handleDeleteComment(comment.commentId)}
                        disabled={isCommentSubmitting}
                      >
                        삭제
                      </S.CommentActionButton>
                    </>
                  ) : null}
                </S.CommentActions>

                {activeReplyCommentId === comment.commentId ? (
                  <S.ReplyComposer>
                    <S.ComposerInput
                      value={replyDraft}
                      onChange={(event) =>
                        setReplyDrafts((prev) => ({
                          ...prev,
                          [comment.commentId]: event.target.value,
                        }))
                      }
                      aria-label={`${comment.userId}님에게 답글`}
                      disabled={isCommentSubmitting}
                      autoFocus
                      placeholder="답글을 입력해 주세요."
                    />
                    <S.ComposerActions>
                      <S.ComposerCancelButton
                        type="button"
                        onClick={() => setActiveReplyCommentId(null)}
                        disabled={isCommentSubmitting}
                      >
                        취소
                      </S.ComposerCancelButton>
                      <S.ComposerSubmitButton
                        type="button"
                        onClick={() => void handleSubmitReply(comment.commentId)}
                        disabled={isCommentSubmitting || !replyDraft.trim()}
                      >
                        {isCommentSubmitting ? "등록 중..." : "등록"}
                      </S.ComposerSubmitButton>
                    </S.ComposerActions>
                  </S.ReplyComposer>
                ) : null}
              </S.CommentContent>
            </S.CommentRow>
          </S.CommentItem>

          {comment.replies?.length ? renderCommentList(comment.replies, depth + 1) : null}
        </Fragment>
      );
    });
  };

  return <>{renderCommentList(comments)}</>;
}
