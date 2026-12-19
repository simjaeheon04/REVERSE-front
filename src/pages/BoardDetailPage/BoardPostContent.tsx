import { Fragment, useEffect, useState } from "react";
import { getAttachmentName, getImageKind, getSafeHttpUrl, splitBodyUrls } from "./boardImage";
import * as S from "./BoardDetailPage.styles";
import BoardImageLightbox from "./BoardImageLightbox";

function BoardImage({ url, onExpand }: { url: string; onExpand: (url: string) => void }) {
  const kind = getImageKind(url);
  const mixedContent = typeof window !== "undefined" && window.location.protocol === "https:" &&
    getSafeHttpUrl(url)?.protocol === "http:";
  const [preview, setPreview] = useState(kind === "image");
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [confirmedImage, setConfirmedImage] = useState(kind === "image");

  useEffect(() => {
    if (kind !== "unknown" || mixedContent) return;
    let cancelled = false;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    void fetch(url, { method: "HEAD", signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          if (!cancelled) setPreview(true);
          return;
        }
        const detected = getImageKind(url, response.headers.get("Content-Type"));
        if (!cancelled) {
          setPreview(detected !== "file");
          setConfirmedImage(detected === "image");
        }
      })
      .catch(() => {
        // An image can load without CORS even when its HEAD response cannot be read.
        if (!cancelled) setPreview(true);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [kind, mixedContent, url]);

  if (kind === "file") return null;
  if (mixedContent) {
    return kind === "image"
      ? <S.ImageNotice>HTTP 이미지는 HTTPS 페이지에서 미리 볼 수 없습니다. 링크로 확인해 주세요.</S.ImageNotice>
      : null;
  }
  if (failed) {
    return confirmedImage
      ? <S.ImageNotice>이미지를 불러오지 못했습니다. 링크로 확인해 주세요.</S.ImageNotice>
      : null;
  }
  if (!preview) return null;
  return (
    <S.ImageFigure hidden={kind === "unknown" && !loaded}>
      <S.ImagePreview type="button" onClick={() => onExpand(url)} aria-label={`${getAttachmentName(url)} 확대 보기`}>
        <S.ImageItem
          src={url}
          alt={getAttachmentName(url)}
          loading={kind === "unknown" ? "eager" : "lazy"}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
        <S.ExpandIcon aria-hidden="true"><S.Icon viewBox="0 0 24 24"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></S.Icon></S.ExpandIcon>
      </S.ImagePreview>
      <S.ImageCaption>{getAttachmentName(url)}</S.ImageCaption>
    </S.ImageFigure>
  );
}

type BoardPostContentProps = {
  content: string;
  imageUrls: string[];
  onDownload: (url: string) => Promise<void>;
};

export default function BoardPostContent({ content, imageUrls, onDownload }: BoardPostContentProps) {
  const [expandedImage, setExpandedImage] = useState<string | null>(null);
  const files = imageUrls.filter((url) => getSafeHttpUrl(url) !== null);
  return (
    <>
      <S.BodyText>
        {splitBodyUrls(content).map((part, index) => part.url ? (
          <Fragment key={`${index}:${part.url}`}>
            <S.BodyLink href={part.url} target="_blank" rel="noopener noreferrer">{part.text}</S.BodyLink>
            <BoardImage url={part.url} onExpand={setExpandedImage} />
          </Fragment>
        ) : part.text)}
      </S.BodyText>
      {files.map((url, index) => <BoardImage key={`${index}:${url}`} url={url} onExpand={setExpandedImage} />)}
      {files.length ? (
        <S.AttachmentSection aria-label="첨부파일">
          <S.AttachmentLabel>첨부파일 <span>{files.length}</span></S.AttachmentLabel>
          <S.FileList>
            {files.map((url, index) => (
              <S.FileItem key={`${index}:${url}`} href={url} download={getAttachmentName(url)} target="_blank" rel="noopener noreferrer"
                onClick={(event) => { event.preventDefault(); void onDownload(url); }}>
                <S.FileType aria-hidden="true">{getAttachmentName(url).match(/\.([a-z0-9]{1,5})$/i)?.[1].toUpperCase() ?? "FILE"}</S.FileType>
                <S.FileName>{getAttachmentName(url)}</S.FileName>
                <S.Icon viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" /></S.Icon>
              </S.FileItem>
            ))}
          </S.FileList>
        </S.AttachmentSection>
      ) : null}
      {expandedImage ? <BoardImageLightbox url={expandedImage} onClose={() => setExpandedImage(null)} /> : null}
    </>
  );
}
