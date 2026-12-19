import { useEffect, useId, useRef } from "react";
import { getAttachmentName } from "./boardImage";
import * as S from "./BoardDetailPage.styles";

export default function BoardImageLightbox({ url, onClose }: { url: string; onClose: () => void }) {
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
    <S.Lightbox ref={dialogRef} aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <S.LightboxBar>
        <span id={titleId}>{getAttachmentName(url)}</span>
        <S.ComposerCancelButton type="button" autoFocus onClick={onClose}>닫기</S.ComposerCancelButton>
      </S.LightboxBar>
      <img src={url} alt={getAttachmentName(url)} referrerPolicy="no-referrer" />
    </S.Lightbox>
  );
}
