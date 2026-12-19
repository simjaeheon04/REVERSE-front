import styled from "styled-components";
import { buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const AccountLayout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: calc(100svh - 70px);
`;
export const Page = styled.main`
  flex: 1;
  min-height: 0;
  padding: 62px 32px 64px;
  background: var(--site-background);
  color: var(--site-text);
  line-height: 1.6;
  @media (max-width: 650px) { padding: 36px 20px 64px; }
`;
export const Inner = styled.div`
  max-width: 880px;
  margin: 0 auto;
`;
export const Breadcrumb = styled.p`
  margin-bottom: 36px;
  color: var(--site-muted);
  font-size: 14px;
  @media (max-width: 650px) { margin-bottom: 26px; }
`;
export const ProfileHeader = styled.section`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 46px;
  @media (max-width: 650px) { flex-wrap: wrap; gap: 14px; margin-bottom: 32px; }
`;
export const AvatarButton = styled.button`
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--site-border);
  border-radius: 50%;
  background: var(--site-surface);
  color: var(--site-accent);
  font: inherit;
  font-size: 29px;
  font-weight: 500;
  cursor: pointer;
  &:hover:not(:disabled) { border-color: var(--site-accent); }
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 4px; }
  &:disabled { cursor: not-allowed; }
  @media (max-width: 650px) { width: 60px; height: 60px; font-size: 23px; }
`;
export const AvatarImage = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
export const HiddenFile = styled.input`
  display: none;
`;
export const Identity = styled.div`
  flex: 1;
  min-width: 0;
`;
export const NameRow = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 12px;
`;
export const UserName = styled.h1`
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
  @media (max-width: 650px) { font-size: 23px; }
`;
export const Role = styled.span`
  color: var(--site-muted);
  font-size: 14px;
`;
export const Handle = styled.p`
  margin-top: 4px;
  color: var(--site-muted);
  font-size: 14px;
  overflow-wrap: anywhere;
`;
export const Introduction = styled.p`
  margin-top: 10px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;
export const OutlineButton = styled.button`
  ${buttonSecondary}
`;
export const EditProfileButton = styled(OutlineButton)`
  flex-shrink: 0;
  @media (max-width: 650px) { margin-left: 74px; }
`;
export const OutlineLink = styled.a`
  ${buttonSecondary}
`;
export const ActivityNav = styled.div`
  display: flex;
  gap: 35px;
  overflow-x: auto;
  border-bottom: 1px solid var(--site-border);
  @media (max-width: 650px) { gap: 23px; }
`;
export const ActivityTab = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  border: 0;
  background: transparent;
  font: inherit;
  cursor: pointer;
  padding: 0 1px 15px;
  border-bottom: 2px solid ${({ $active }) => $active ? "var(--site-accent)" : "transparent"};
  color: ${({ $active }) => $active ? "var(--site-text)" : "var(--site-muted)"};
  font-size: 14px;
  font-weight: ${({ $active }) => $active ? 500 : 400};
  white-space: nowrap;
  text-decoration: none;
  &:hover { color: var(--site-text); }
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: -2px; }
`;
export const Overview = styled.div`
  padding-top: 32px;
  > p { margin-bottom: 18px; }
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 8px; }
  @media (max-width: 650px) { padding-top: 28px; }
`;
export const SectionTitle = styled.h2`
  margin: 0 0 17px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: -0.02em;
`;
export const InfoList = styled.dl`
  margin: 0;
`;
export const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 140px minmax(0, 1fr);
  gap: 10px;
  align-items: baseline;
  padding: 13px 0;
  font-size: 14px;
  @media (max-width: 650px) { grid-template-columns: 96px minmax(0, 1fr); }
`;
export const InfoLabel = styled.dt`
  color: var(--site-muted);
`;
export const InfoValue = styled.dd`
  margin: 0;
  overflow-wrap: anywhere;
`;
export const SecuritySection = styled.section`
  margin-top: 36px;
  padding-top: 29px;
  border-top: 1px solid var(--site-border);
  @media (max-width: 650px) { margin-top: 26px; padding-top: 24px; }
`;
export const SecurityRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px 20px;
  padding: 8px 0;
`;
export const SecurityTitle = styled.p`
  font-size: 14px;
`;
export const Note = styled.p`
  margin-top: 3px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.7;
`;
export const ErrorText = styled.p`
  margin-top: 14px;
  color: var(--site-error, #ffb1b1);
  font-size: 14px;
  line-height: 1.7;
`;
export const SuccessText = styled.p`
  color: var(--site-accent);
  font-size: 14px;
  line-height: 1.7;
`;
export const EditDialog = styled.dialog`
  width: min(440px, calc(100% - 32px));
  max-height: calc(100svh - 48px);
  margin: auto;
  padding: 0;
  overflow-y: auto;
  border: 1px solid var(--site-border);
  border-radius: 12px;
  background: var(--site-surface);
  color: var(--site-text);
  &::backdrop { background: rgba(0, 0, 0, 0.6); backdrop-filter: blur(4px); }
`;
export const EditForm = styled.form`
  padding: 26px;
`;
export const DialogTitle = styled.h2`
  margin: 0 0 24px;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
`;
export const FieldLabel = styled.label`
  display: block;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.5;
`;
export const IntroInput = styled.textarea`
  display: block;
  width: 100%;
  min-height: 120px;
  margin-top: 8px;
  padding: 12px;
  border: 1px solid var(--site-border);
  border-radius: 6px;
  background: var(--site-background);
  color: var(--site-text);
  font: inherit;
  font-size: 16px;
  line-height: 1.7;
  resize: vertical;
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 2px; }
  &::placeholder { color: var(--site-muted); }
`;
export const EditActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 24px;
`;
export const SaveButton = styled(OutlineButton)`
  ${buttonPrimary}
  &:hover:not(:disabled) { background: var(--site-accent); border-color: var(--site-accent); filter: brightness(1.08); }
`;

export const ListHeader = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-bottom: 6px;
  > h2 { margin-bottom: 12px; }
`;
export const ListCount = styled.span`
  color: var(--site-muted);
  font-size: 14px;
`;
export const EmptyState = styled.div`
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 56px 16px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.7;
  text-align: center;
`;
export const ActivityList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;
export const ActivityRow = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px 0;
  border-bottom: 1px solid var(--site-border);
  @media (max-width: 650px) { align-items: flex-start; gap: 12px; }
`;
export const ActivityInfo = styled.div`
  min-width: 0;
`;
export const ActivityTitle = styled.h3`
  font-size: 15px;
  font-weight: 500;
  line-height: 1.6;
  overflow-wrap: anywhere;
`;
export const ActivityDescription = styled.p`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  margin-top: 6px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.7;
  overflow-wrap: anywhere;
`;
export const ActivityMeta = styled.div`
  display: grid;
  justify-items: end;
  gap: 8px;
  flex-shrink: 0;
`;
export const ActivityStatus = styled.span`
  padding: 2px 8px;
  border: 1px solid var(--site-border);
  border-radius: 5px;
  color: var(--site-muted);
  font-size: 13px;
  line-height: 1.5;
`;
export const ActivityDate = styled.span`
  color: var(--site-muted);
  font-size: 13px;
  line-height: 1.5;
`;
export const Pagination = styled.nav`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 24px;
`;
