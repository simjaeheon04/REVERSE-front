import { AxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  createBoardComment,
  createBoardReply,
  deleteBoardComment,
  deleteBoardPost,
  getBoardComments,
  getBoardErrorMessage,
  getMultiBoardPosts,
  getBoardPostDetail,
  toggleBoardLike,
  updateBoardComment,
  type BoardComment,
  type BoardPostDetail,
} from "../services/boardApi";
import { useAuthStore } from "../stores/authStore";
import { getAttachmentName, getSafeHttpUrl } from "../pages/BoardDetailPage/boardImage";

type BoardDetailLocationState = {
  boardPostFallback?: BoardPostDetail;
};

export default function useBoardDetail() {
  const { postId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const currentUserId = useAuthStore((state) => state.userId);
  const [post, setPost] = useState<BoardPostDetail | null>(null);
  const [verifiedOwner, setVerifiedOwner] = useState("");
  const [isDeletingPost, setIsDeletingPost] = useState(false);
  const [postActionError, setPostActionError] = useState("");
  const [comments, setComments] = useState<BoardComment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCommentsLoading, setIsCommentsLoading] = useState(false);
  const [isLiked, setIsLiked] = useState<boolean | null>(null);
  const [isLikeSubmitting, setIsLikeSubmitting] = useState(false);
  const [isCommentSubmitting, setIsCommentSubmitting] = useState(false);
  const [activeReplyCommentId, setActiveReplyCommentId] = useState<number | null>(null);
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [replyDrafts, setReplyDrafts] = useState<Record<number, string>>({});
  const [editDrafts, setEditDrafts] = useState<Record<number, string>>({});
  const [commentDraft, setCommentDraft] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [commentMessage, setCommentMessage] = useState("");

  const parsedPostId = useMemo(() => {
    const parsed = Number(postId);
    if (!Number.isSafeInteger(parsed) || parsed <= 0) {
      return null;
    }

    return parsed;
  }, [postId]);

  const boardIdParam = searchParams.get("boardId");
  const fallbackPost = (location.state as BoardDetailLocationState | null)?.boardPostFallback;

  const loadFallbackPost = useCallback(async () => {
    if (parsedPostId === null) {
      return null;
    }

    if (fallbackPost?.id === parsedPostId) {
      return fallbackPost;
    }

    const parsedBoardId = boardIdParam ? Number(boardIdParam) : NaN;
    if (!Number.isFinite(parsedBoardId)) {
      return null;
    }

    const result = await getMultiBoardPosts(parsedBoardId, { page: 0 });
    const matchedPost = result.content.find(
      (item) => item.postId === parsedPostId || item.id === parsedPostId
    );

    if (!matchedPost) {
      return null;
    }

    return {
      id: matchedPost.postId || matchedPost.id,
      boardId: matchedPost.boardId,
      category: matchedPost.category,
      title: matchedPost.title,
      content: matchedPost.content ?? "",
      userId:
        matchedPost.author ??
        matchedPost.authorName ??
        matchedPost.writerName ??
        matchedPost.nickname ??
        matchedPost.userId,
      createdAt: matchedPost.createdAt,
      modifiedAt: null,
      commentCount: matchedPost.commentCount,
      likeCount: matchedPost.likeCount,
      imageUrls: matchedPost.imageUrls,
    } satisfies BoardPostDetail;
  }, [boardIdParam, fallbackPost, parsedPostId]);

  const loadPost = useCallback(async () => {
    if (parsedPostId === null) {
      setPost(null);
      setErrorMessage("유효하지 않은 게시글 경로입니다.");
      return;
    }

    try {
      setIsLoading(true);
      setErrorMessage("");
      const result = await getBoardPostDetail(parsedPostId);
      setVerifiedOwner(result.userId);
      setPost(result);
    } catch (error) {
      setVerifiedOwner("");
      // 서버가 거부한 조회를 이전 목록 데이터로 성공 처리하지 않습니다.
      let fallback: BoardPostDetail | null = null;
      if (error instanceof AxiosError && !error.response) {
        try {
          fallback = await loadFallbackPost();
        } catch {
          // 원래 상세 조회 오류를 아래에서 표시합니다.
        }
      }

      if (fallback) {
        setPost(fallback);
        setErrorMessage("");
        return;
      }

      setPost(null);
      setErrorMessage(getBoardErrorMessage(error, "게시글 상세 정보를 불러오지 못했습니다."));
    } finally {
      setIsLoading(false);
    }
  }, [loadFallbackPost, parsedPostId]);

  const loadComments = useCallback(async () => {
    if (parsedPostId === null) {
      setComments([]);
      return;
    }

    try {
      setIsCommentsLoading(true);
      const result = await getBoardComments(parsedPostId);
      setComments(result);
    } catch {
      setComments([]);
      setCommentMessage("댓글 목록을 불러오지 못했습니다.");
    } finally {
      setIsCommentsLoading(false);
    }
  }, [parsedPostId]);

  useEffect(() => {
    void loadPost();
  }, [loadPost]);

  useEffect(() => {
    void loadComments();
  }, [loadComments]);

  const refreshBoardDetail = async () => {
    await Promise.all([loadPost(), loadComments()]);
  };

  const downloadFile = async (fileUrl: string) => {
    if (!getSafeHttpUrl(fileUrl)) return;
    const fileName = getAttachmentName(fileUrl);

    try {
      const response = await fetch(fileUrl);

      if (!response.ok) {
        throw new Error(`download failed: ${response.status}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = fileName;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  const handleDownloadFiles = () => {
    post?.imageUrls.filter((fileUrl) => getSafeHttpUrl(fileUrl) !== null).forEach((fileUrl) => {
      void downloadFile(fileUrl);
    });
  };

  const handleToggleLike = async () => {
    if (parsedPostId === null || !post) {
      return;
    }

    try {
      setIsLikeSubmitting(true);
      setCommentMessage("");
      const isLiked = await toggleBoardLike(parsedPostId);
      setIsLiked(isLiked);
      setPost((prev) =>
        prev
          ? {
              ...prev,
              likeCount: Math.max(0, prev.likeCount + (isLiked ? 1 : -1)),
            }
          : prev
      );
    } catch {
      setCommentMessage("좋아요 처리에 실패했습니다.");
    } finally {
      setIsLikeSubmitting(false);
    }
  };

  const handleSubmitComment = async () => {
    if (parsedPostId === null || !commentDraft.trim()) {
      setCommentMessage("댓글 내용을 입력해 주세요.");
      return;
    }

    try {
      setIsCommentSubmitting(true);
      setCommentMessage("");
      await createBoardComment(parsedPostId, {
        commentDetail: commentDraft.trim(),
      });
      setCommentDraft("");
      await refreshBoardDetail();
    } catch {
      setCommentMessage("댓글 등록에 실패했습니다.");
    } finally {
      setIsCommentSubmitting(false);
    }
  };

  const handleSubmitReply = async (commentId: number) => {
    if (parsedPostId === null) {
      return;
    }

    const replyDraft = replyDrafts[commentId] ?? "";

    if (!replyDraft.trim()) {
      setCommentMessage("답글 내용을 입력해 주세요.");
      return;
    }

    try {
      setIsCommentSubmitting(true);
      setCommentMessage("");
      await createBoardReply(parsedPostId, commentId, {
        commentDetail: replyDraft.trim(),
      });
      setReplyDrafts((prev) => ({
        ...prev,
        [commentId]: "",
      }));
      setActiveReplyCommentId(null);
      await refreshBoardDetail();
    } catch {
      setCommentMessage("답글 등록에 실패했습니다.");
    } finally {
      setIsCommentSubmitting(false);
    }
  };

  const handleStartEditComment = (comment: BoardComment) => {
    setEditingCommentId(comment.commentId);
    setActiveReplyCommentId(null);
    setEditDrafts((prev) => ({
      ...prev,
      [comment.commentId]: comment.commentDetail,
    }));
  };

  const handleUpdateComment = async (commentId: number) => {
    const editDraft = editDrafts[commentId] ?? "";

    if (!editDraft.trim()) {
      setCommentMessage("수정할 댓글 내용을 입력해 주세요.");
      return;
    }

    try {
      setIsCommentSubmitting(true);
      setCommentMessage("");
      await updateBoardComment(commentId, {
        commentDetail: editDraft.trim(),
      });
      setEditingCommentId(null);
      await refreshBoardDetail();
    } catch {
      setCommentMessage("댓글 수정에 실패했습니다.");
    } finally {
      setIsCommentSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    try {
      setIsCommentSubmitting(true);
      setCommentMessage("");
      await deleteBoardComment(commentId);
      await refreshBoardDetail();
    } catch {
      setCommentMessage("댓글 삭제에 실패했습니다.");
    } finally {
      setIsCommentSubmitting(false);
    }
  };

  const canManagePost = !!post && !!currentUserId && verifiedOwner === currentUserId;
  const handleDeletePost = async () => {
    if (!post || !canManagePost || isDeletingPost) return;
    setIsDeletingPost(true);
    setPostActionError("");
    try {
      await deleteBoardPost(post.id);
      navigate("/board", { replace: true });
    } catch (error) {
      setPostActionError(getBoardErrorMessage(error, "게시글을 삭제하지 못했습니다."));
      setIsDeletingPost(false);
    }
  };

  return {
    canManagePost, isDeletingPost, postActionError, handleDeletePost,
    currentUserId, post, comments, isLoading, isCommentsLoading, isLiked,
    isLikeSubmitting, isCommentSubmitting, activeReplyCommentId, editingCommentId,
    replyDrafts, editDrafts, commentDraft, errorMessage, commentMessage,
    setActiveReplyCommentId, setEditingCommentId, setReplyDrafts, setEditDrafts,
    setCommentDraft, downloadFile, handleDownloadFiles, handleToggleLike, handleSubmitComment,
    handleSubmitReply, handleStartEditComment, handleUpdateComment, handleDeleteComment,
  };
}
