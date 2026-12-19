import { useRef, useState } from "react";
import Footer from "../../components/common/footer/Footer";
import { useBoardWriteForm } from "../../hooks/useBoardWriteForm";
import { getAttachmentName, getImageKind, getSafeHttpUrl } from "../BoardDetailPage/boardImage";
import BoardWriteConfirmDialog from "./BoardWriteConfirmDialog";
import * as S from "./BoardWritePage.styles";

export default function BoardWritePage() {
  const form = useBoardWriteForm();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLinkOpen, setIsLinkOpen] = useState(false);
  const isBusy = form.isLoading || form.isUploading || form.isSubmitting;

  return (
    <S.Layout>
      <S.Page>
        <S.Frame>
          <S.BackButton type="button" onClick={form.handleCancel} disabled={isBusy}>게시판으로</S.BackButton>
          <S.HeroTitle>{form.isEditMode ? "게시글 수정" : "게시글 작성"}</S.HeroTitle>
          {form.isLoading && <S.Note role="status">게시글을 불러오는 중입니다.</S.Note>}
          <S.FormCard onSubmit={form.handleSubmit}>
            <S.CategoryRow>
              <S.Label htmlFor="board-category">카테고리</S.Label>
              <S.CategorySelect
                id="board-category"
                value={form.selectedCategory?.boardId ?? ""}
                onChange={(event) => form.setSelectedCategory(form.categories.find((category) => String(category.boardId) === event.target.value) ?? null)}
                disabled={form.isEditMode || form.isLoading || form.isSubmitting || form.categories.length === 0}
              >
                {form.categories.length === 0 && <option value="">사용 가능한 게시판 없음</option>}
                {form.categories.map((category) => <option key={`${category.boardId}-${category.label}`} value={category.boardId ?? ""}>{category.label}</option>)}
              </S.CategorySelect>
            </S.CategoryRow>
            <S.Input
              id="board-title"
              type="text"
              aria-label="제목"
              value={form.title}
              placeholder="제목을 입력하세요"
              required
              onChange={(event) => form.setTitle(event.target.value)}
              disabled={form.isLoading || form.isSubmitting}
            />
            <S.TextArea
              id="board-content"
              aria-label="본문"
              value={form.content}
              placeholder="내용을 작성하세요."
              required
              onChange={(event) => form.setContent(event.target.value)}
              disabled={form.isLoading || form.isSubmitting}
            />
            <S.Attachments>
              <S.Tools>
                <S.ToolButton type="button" onClick={() => fileInputRef.current?.click()} disabled={isBusy}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m21 11-9 9a6 6 0 0 1-8.5-8.5L14 1a4 4 0 0 1 5.7 5.7L9 17a2 2 0 0 1-2.8-2.8L16 4" /></svg>
                  {form.isUploading ? "업로드 중..." : "파일 첨부"}
                </S.ToolButton>
                <S.ToolButton type="button" aria-expanded={isLinkOpen} aria-controls="board-link-editor" onClick={() => setIsLinkOpen((open) => !open)} disabled={isBusy}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m10 13 4-4M9 15l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M15 9l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" /></svg>
                  링크 추가
                </S.ToolButton>
                <S.CharacterCount>{form.content.length.toLocaleString()}자</S.CharacterCount>
              </S.Tools>
              <S.AttachmentRow id="board-link-editor" hidden={!isLinkOpen}>
                <S.AttachmentInput
                  type="text"
                  inputMode="url"
                  aria-label="첨부 URL"
                  value={form.attachmentDraft}
                  placeholder="https://"
                  onChange={(event) => form.setAttachmentDraft(event.target.value)}
                  onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); form.handleAddAttachmentUrl(); } }}
                  disabled={isBusy}
                />
                <S.CancelButton type="button" onClick={form.handleAddAttachmentUrl} disabled={isBusy || !form.attachmentDraft.trim()}>추가</S.CancelButton>
              </S.AttachmentRow>
              {form.attachments.length > 0 && (
                <S.AttachmentList aria-label="첨부파일 목록">
                  {form.attachments.map((attachment, index) => {
                    const url = getSafeHttpUrl(attachment);
                    const name = getAttachmentName(attachment);
                    return (
                    <S.AttachmentItem key={`${attachment}-${index}`}>
                      {url && getImageKind(attachment) === "image" && <S.AttachmentPreview
                        src={url.href} alt="" loading="lazy" referrerPolicy="no-referrer"
                        onError={(event) => { event.currentTarget.hidden = true; }} />}
                      <S.AttachmentName title={name}>{url ? <a href={url.href} target="_blank" rel="noopener noreferrer">{name}</a> : name}</S.AttachmentName>
                      <S.ToolButton type="button" aria-label={`${name} 첨부 제거`} onClick={() => form.handleRemoveAttachment(index)} disabled={isBusy}>삭제</S.ToolButton>
                    </S.AttachmentItem>
                    );
                  })}
                </S.AttachmentList>
              )}
              <S.FileInput ref={fileInputRef} type="file" multiple onChange={(event) => void form.handleFileChange(event)} />
            </S.Attachments>
            {form.errorMessage && <S.ErrorText role="alert">{form.errorMessage}</S.ErrorText>}
            <S.ActionRow>
              <S.CancelButton type="button" onClick={form.handleCancel} disabled={isBusy}>취소</S.CancelButton>
              <S.SubmitButton type="submit" disabled={form.isSaveBlocked || !form.title.trim() || !form.content.trim()}>
                {form.isSubmitting ? "저장 중..." : form.isEditMode ? "수정하기" : "게시하기"}
              </S.SubmitButton>
            </S.ActionRow>
          </S.FormCard>
        </S.Frame>
      </S.Page>
      <Footer />
      {form.modalContent && (
        <BoardWriteConfirmDialog
          title={form.modalContent.title}
          description={form.modalContent.description}
          isSubmitting={form.isSubmitting}
          isConfirmDisabled={form.isSubmitting || (form.modalType !== "cancel" && form.isSaveBlocked)}
          onClose={form.closeModal}
          onConfirm={form.handleConfirm}
        />
      )}
    </S.Layout>
  );
}
