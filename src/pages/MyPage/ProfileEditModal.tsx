import { useEffect, useId, useRef, useState } from "react";
import * as S from "./MyPage.styles";

type ProfileEditModalProps = {
  introduction: string;
  isSaving: boolean;
  errorMessage: string;
  onSave: (value: string) => Promise<boolean>;
  onClose: () => void;
};

export default function ProfileEditModal({ introduction, isSaving, errorMessage, onSave, onClose }: ProfileEditModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const fieldId = useId();
  const [draft, setDraft] = useState(introduction);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <S.EditDialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!isSaving) onClose();
      }}
      onClick={(event) => {
        if (isSaving || event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
      }}
    >
      <S.EditForm onSubmit={async (event) => {
        event.preventDefault();
        if (await onSave(draft)) onClose();
      }}>
        <S.DialogTitle id={titleId}>프로필 수정</S.DialogTitle>
        <S.FieldLabel htmlFor={fieldId}>자기소개</S.FieldLabel>
        <S.IntroInput
          id={fieldId}
          autoFocus
          value={draft}
          disabled={isSaving}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="나를 소개하는 한마디를 남겨 주세요."
        />
        {errorMessage && <S.ErrorText role="alert">{errorMessage}</S.ErrorText>}
        <S.EditActions>
          <S.OutlineButton type="button" onClick={onClose} disabled={isSaving}>취소</S.OutlineButton>
          <S.SaveButton type="submit" disabled={isSaving}>{isSaving ? "저장 중..." : "저장"}</S.SaveButton>
        </S.EditActions>
      </S.EditForm>
    </S.EditDialog>
  );
}
