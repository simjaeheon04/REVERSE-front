import { useEffect, useRef } from "react";
import * as S from "./BoardWritePage.styles";

type BoardWriteConfirmDialogProps = {
  title: string;
  description: string;
  isSubmitting: boolean;
  isConfirmDisabled: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
};

export default function BoardWriteConfirmDialog({ title, description, isSubmitting, isConfirmDisabled, onClose, onConfirm }: BoardWriteConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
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
    <S.ConfirmDialog ref={dialogRef} aria-labelledby="board-write-confirm-title" aria-describedby="board-write-confirm-description" onCancel={(event) => { event.preventDefault(); if (!isSubmitting) onClose(); }}>
      <S.DialogContent>
        <S.ModalTitle id="board-write-confirm-title">{title}</S.ModalTitle>
        <S.ModalText id="board-write-confirm-description">{description}</S.ModalText>
        <S.ModalActions>
          <S.CancelButton type="button" autoFocus onClick={onClose} disabled={isSubmitting}>돌아가기</S.CancelButton>
          <S.SubmitButton type="button" onClick={() => void onConfirm()} disabled={isConfirmDisabled}>{isSubmitting ? "저장 중..." : "확인"}</S.SubmitButton>
        </S.ModalActions>
      </S.DialogContent>
    </S.ConfirmDialog>
  );
}
