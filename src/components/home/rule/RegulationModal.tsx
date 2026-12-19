import { useEffect, useId, useRef } from "react";
import type { TermsResponse } from "../../../services/termsApi";
import * as S from "./RuleSection.styles";

type RegulationModalProps = {
  term: TermsResponse;
  onClose: () => void;
};

export default function RegulationModal({ term, onClose }: RegulationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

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
    <S.Modal
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        ) onClose();
      }}
    >
      <S.ModalHeader>
        <div>
          <S.ModalTitle id={titleId}>{term.title || "동아리 운영규정"}</S.ModalTitle>
          {term.version && <S.ModalVersion>버전 {term.version}</S.ModalVersion>}
        </div>
        <S.CloseButton type="button" autoFocus onClick={onClose}>닫기</S.CloseButton>
      </S.ModalHeader>
      <S.RuleContent>{term.contents}</S.RuleContent>
    </S.Modal>
  );
}
