import styled, { css } from "styled-components";
import { buttonDanger, buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";
import { Link } from "react-router-dom";

const subtleControl = css`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: 0;
  padding: 3px 0;
  background: transparent;
  color: var(--site-muted);
  font: inherit;
  font-size: 13px;
  text-decoration: none;
  cursor: pointer;
  &:hover, &[aria-pressed="true"] { color: var(--site-text); }
  &:disabled { opacity: .45; cursor: default; }
`;

export const Page = styled.main`
  min-height: calc(100vh - 70px);
  background: var(--site-background);
  color: var(--site-text);
  line-height: 1.65;
  button:focus-visible, a:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 4px; }
`;
export const Inner = styled.div`
  max-width: 880px;
  margin: 0 auto;
  padding: 48px 32px 72px;
  @media (max-width: 650px) { padding: 32px 22px 45px; }
`;
export const BackLink = styled(Link)`${subtleControl}`;
export const Article = styled.article`min-width: 0;`;
export const OwnerActions = styled.nav`
  display: flex;
  gap: var(--site-space-4);
  margin-top: var(--site-space-3);
`;
export const PostHeader = styled.header`
  padding: 32px 0 24px;
  border-bottom: 1px solid var(--site-border);
`;
export const Category = styled.p`color: var(--site-muted); font-size: 12px;`;
export const Title = styled.h1`
  margin: 10px 0 22px;
  font-size: clamp(24px, 3.5vw, 32px);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -.9px;
  overflow-wrap: anywhere;
`;
export const AuthorBlock = styled.div`display: flex; align-items: center; gap: 10px;`;
export const Avatar = styled.span`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--site-surface);
  color: var(--site-accent);
  font-size: 12px;
`;
export const AuthorInfo = styled.div`display: flex; flex-direction: column; gap: 1px; min-width: 0;`;
export const AuthorName = styled.span`font-size: 13px; font-weight: 500; overflow-wrap: anywhere;`;
export const DateText = styled.time`color: var(--site-muted); font-size: 12px;`;
export const BodyBox = styled.div`padding: 30px 0 28px;`;
export const BodyText = styled.div`
  font-size: 15px;
  line-height: 1.9;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;
export const BodyLink = styled.a`color: var(--site-accent); overflow-wrap: anywhere; text-underline-offset: 3px;`;
export const ImageNotice = styled.span`display: block; margin: 12px 0; color: var(--site-muted); font-size: 12px;`;
export const AttachmentSection = styled.section`margin-top: 28px;`;
export const AttachmentLabel = styled.h2`
  margin: 0 0 12px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 500;
  span { margin-left: 6px; }
`;
export const ImageFigure = styled.figure`
  margin: 20px 0 24px;
  max-width: 540px;
  &[hidden] { display: none; }
`;
export const ImagePreview = styled.button`
  display: block;
  position: relative;
  width: 100%;
  padding: 0;
  border: 1px solid var(--site-border);
  border-radius: 7px;
  overflow: hidden;
  background: var(--site-surface);
  color: var(--site-text);
  cursor: zoom-in;
  &:hover { border-color: var(--site-muted); }
`;
export const ImageItem = styled.img`
  display: block;
  width: 100%;
  height: auto;
  max-height: 380px;
  object-fit: contain;
`;
export const ExpandIcon = styled.span`
  position: absolute;
  top: 10px;
  right: 10px;
  display: grid;
  place-items: center;
  padding: 7px;
  border-radius: 5px;
  background: rgb(25 54 85 / 85%);
  color: var(--site-background);
`;
export const ImageCaption = styled.figcaption`margin-top: 8px; color: var(--site-muted); font-size: 12px; overflow-wrap: anywhere;`;
export const FileList = styled.div`border-top: 1px solid var(--site-border);`;
export const FileItem = styled.a`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 2px;
  border-bottom: 1px solid var(--site-border);
  color: var(--site-muted);
  text-decoration: none;
  &:hover { background: var(--site-surface); color: var(--site-text); }
`;
export const FileType = styled.span`
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 40px;
  border: 1px solid var(--site-border);
  border-radius: 5px;
  font-size: 10px;
`;
export const FileName = styled.span`flex: 1; min-width: 0; color: var(--site-text); font-size: 13px; overflow-wrap: anywhere;`;
export const Icon = styled.svg`
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  stroke: currentColor;
  stroke-width: 1.5;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
`;
export const ActionBar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 20px;
  padding-bottom: 25px;
  border-bottom: 1px solid var(--site-border);
`;
export const LikeButton = styled.button`${subtleControl}`;
export const CommentLink = styled.a`${subtleControl}`;
export const DownloadButton = styled.button`${subtleControl} margin-left: auto; font-size: 12px;`;
export const CommentSection = styled.section`padding-top: 27px; scroll-margin-top: 90px;`;
export const CommentHeader = styled.h2`
  margin: 0 0 20px;
  font-size: 17px;
  font-weight: 600;
  span { margin-left: 6px; color: var(--site-muted); font-size: 14px; font-weight: 400; }
`;
export const CommentList = styled.div`min-width: 0;`;
export const CommentItem = styled.div<{ $depth: number }>`
  padding: 20px 0;
  margin-left: ${({ $depth }) => Math.min($depth, 3) * 44}px;
  border-bottom: 1px solid var(--site-border);
  &:first-child { padding-top: 0; }
  @media (max-width: 650px) { margin-left: ${({ $depth }) => Math.min($depth, 3) * 20}px; }
`;
export const CommentRow = styled.div`display: flex; align-items: flex-start; gap: 12px;`;
export const CommentAvatar = styled(Avatar)``;
export const CommentContent = styled.div`flex: 1; min-width: 0;`;
export const CommentMeta = styled.div`display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px;`;
export const CommentAuthor = styled.span`font-size: 13px; font-weight: 500; overflow-wrap: anywhere;`;
export const CommentDate = styled(DateText)``;
export const CommentText = styled.p`margin: 9px 0 10px; font-size: 14px; line-height: 1.75; white-space: pre-wrap; overflow-wrap: anywhere;`;
export const CommentActions = styled.div`display: flex; gap: 15px;`;
export const CommentActionButton = styled.button`${subtleControl} font-size: 12px;`;
export const CommentComposer = styled.div`display: flex; align-items: flex-start; gap: 12px; margin-top: 24px;`;
export const ComposeMain = styled.div`flex: 1; min-width: 0;`;
export const ReplyComposer = styled.div`margin-top: 12px;`;
export const ComposerInput = styled.textarea<{ $isMainComposer?: boolean }>`
  display: block;
  width: 100%;
  height: ${({ $isMainComposer }) => $isMainComposer ? "96px" : "76px"};
  padding: 12px 14px;
  border: 1px solid var(--site-border);
  border-radius: 6px;
  background: var(--site-surface);
  color: var(--site-text);
  font: inherit;
  font-size: 14px;
  line-height: 1.7;
  resize: none;
  overflow-y: auto;
  outline: none;
  &::placeholder { color: var(--site-muted); }
  &:focus { border-color: var(--site-accent); }
  &:disabled { opacity: .6; }
`;
export const ComposerActions = styled.div`display: flex; justify-content: flex-end; gap: 10px; margin-top: 10px;`;
export const ComposerCancelButton = styled.button`
  ${buttonSecondary}
`;
export const ComposerSubmitButton = styled(ComposerCancelButton)`
  ${buttonPrimary}
`;
export const DeleteConfirmButton = styled.button`
  ${buttonDanger}
`;
export const CommentEmptyText = styled.p`color: var(--site-muted); font-size: 13px; line-height: 1.7;`;
export const CommentMessage = styled(CommentEmptyText)`margin-bottom: 16px;`;
export const EmptyState = styled.div`padding: 60px 0; font-size: 14px; color: var(--site-muted);`;
export const Lightbox = styled.dialog`
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 0;
  max-width: 94vw;
  max-height: 94dvh;
  border: 0;
  background: transparent;
  color: var(--site-background);
  button { color: inherit; border-color: var(--site-sky); }
  button:hover { background: var(--site-text); }
  &::backdrop { background: #000d; }
  img { display: block; max-width: 90vw; max-height: 80dvh; object-fit: contain; }
`;
export const LightboxBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 10px 0;
  font-size: 13px;
  span { min-width: 0; overflow-wrap: anywhere; }
`;
