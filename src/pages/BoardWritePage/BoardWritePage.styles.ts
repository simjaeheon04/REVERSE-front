import styled, { css } from "styled-components";
import { buttonPrimary, buttonQuiet, buttonSecondary } from "../../styles/buttonStyles";

const focusRing = css`
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 3px; }
`;
export const Layout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - 70px);
  background: var(--site-background);
  color: var(--site-text);
`;
export const Page = styled.main`
  flex: 1;
  width: 100%;
  padding: 52px 32px 70px;
  line-height: 1.65;
  @media (max-width: 650px) { padding: 35px 22px 45px; }
`;
export const Frame = styled.div`
  max-width: 816px;
  margin: 0 auto;
`;
export const BackButton = styled.button`
  ${buttonQuiet}
  &:hover:not(:disabled) { color: var(--site-text); }
`;
export const HeroTitle = styled.h1`
  margin: 23px 0 30px;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.035em;
  @media (max-width: 650px) { font-size: 26px; }
`;
export const FormCard = styled.form`
  width: 100%;
`;
export const CategoryRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px 16px;
  margin-bottom: 24px;
`;
export const Label = styled.label`
  color: var(--site-muted);
  font-size: 14px;
`;
export const CategorySelect = styled.select`
  max-width: 100%;
  min-height: 40px;
  padding: 8px 32px 8px 12px;
  border: 1px solid var(--site-border);
  border-radius: 6px;
  background: var(--site-surface);
  color: var(--site-text);
  color-scheme: var(--site-color-scheme, dark);
  font: inherit;
  font-size: 14px;
  &:disabled { opacity: 0.65; cursor: not-allowed; }
  ${focusRing}
`;
export const Input = styled.input`
  display: block;
  width: 100%;
  padding: 15px 0 22px;
  border: 0;
  border-bottom: 1px solid var(--site-border);
  border-radius: 0;
  background: transparent;
  color: var(--site-text);
  font: inherit;
  font-size: 27px;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.025em;
  outline: none;
  &::placeholder { color: var(--site-muted); }
  &:focus { border-color: var(--site-accent); }
  @media (max-width: 650px) { font-size: 23px; }
`;
export const TextArea = styled.textarea`
  display: block;
  width: 100%;
  height: 380px;
  padding: 23px 0 12px;
  border: 0;
  background: transparent;
  color: var(--site-text);
  font: inherit;
  font-size: 16px;
  line-height: 1.9;
  resize: none;
  overflow-y: auto;
  &::placeholder { color: var(--site-muted); }
  &:focus-visible { outline: 1px solid var(--site-border); outline-offset: 4px; }
  @media (max-width: 650px) { height: 300px; }
`;
export const Attachments = styled.div`
  padding: 12px 0 24px;
  border-top: 1px solid var(--site-border);
`;
export const Tools = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 18px;
`;
export const ToolButton = styled.button`
  ${buttonQuiet}
  &:hover:not(:disabled) { color: var(--site-text); }
`;
export const CharacterCount = styled.span`
  margin-left: auto;
  color: var(--site-muted);
  font-size: 14px;
`;
export const AttachmentRow = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 14px;
  &[hidden] { display: none; }
`;
export const AttachmentInput = styled.input`
  flex: 1;
  min-width: 0;
  padding: 8px 10px;
  border: 1px solid var(--site-border);
  border-radius: 5px;
  background: var(--site-surface);
  color: var(--site-text);
  font: inherit;
  font-size: 16px;
  &::placeholder { color: var(--site-muted); }
  ${focusRing}
`;
export const AttachmentList = styled.ul`
  display: grid;
  gap: 8px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
`;
export const AttachmentItem = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
`;
export const AttachmentName = styled.span`
  flex: 1;
  min-width: 0;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;
`;
export const FileInput = styled.input`
  display: none;
`;
export const AttachmentPreview = styled.img`
  flex: none;
  width: 48px;
  height: 36px;
  border-radius: 4px;
  object-fit: cover;
`;
export const ErrorText = styled.p`
  margin: 16px 0;
  color: var(--site-error, #ffb1b1);
  font-size: 14px;
  line-height: 1.7;
`;
export const Note = styled.p`
  margin-bottom: 16px;
  color: var(--site-muted);
  font-size: 14px;
`;
export const ActionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 21px;
  border-top: 1px solid var(--site-border);
`;
export const CancelButton = styled.button`
  ${buttonSecondary}
`;
export const SubmitButton = styled(CancelButton)`
  ${buttonPrimary}
  &:hover:not(:disabled) { background: var(--site-accent); border-color: var(--site-accent); }
`;
export const ConfirmDialog = styled.dialog`
  width: min(400px, calc(100% - 32px));
  max-height: calc(100svh - 48px);
  margin: auto;
  padding: 0;
  overflow-y: auto;
  border: 1px solid var(--site-border);
  border-radius: 9px;
  background: var(--site-surface);
  color: var(--site-text);
  &::backdrop { background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(3px); }
`;
export const DialogContent = styled.div`
  padding: 25px;
`;
export const ModalTitle = styled.h2`
  margin: 0;
  font-size: 19px;
  font-weight: 600;
  line-height: 1.5;
  word-break: keep-all;
`;
export const ModalText = styled.p`
  margin-top: 14px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.7;
  word-break: keep-all;
`;
export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 9px;
  margin-top: 24px;
`;
