import styled from "styled-components";
import { buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.main`
  min-height: calc(100vh - 70px);
  padding: 54px 24px 72px;
  background: var(--site-background);
  color: var(--site-text);
`;

export const Inner = styled.div`
  width: min(100%, 1128px);
  margin: 0 auto;
`;

export const Title = styled.h1`
  margin: 0 0 28px;
  color: var(--site-muted);
  font-family: "Jersey 25", "Noto Sans KR", sans-serif;
  font-size: clamp(58px, 8vw, 96px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0;
`;

export const Divider = styled.div`
  height: 1px;
  margin-bottom: 28px;
  background: var(--site-border);
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 36px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const MainColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 42px;
`;

export const SideColumn = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const SectionTitle = styled.h2`
  position: relative;
  z-index: 1;
  width: fit-content;
  margin: 0 0 -2px;
  color: var(--site-text);
  font-family: "Jersey 25", "Noto Sans KR", sans-serif;
  font-size: 34px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: -24px;
    bottom: -4px;
    height: 5px;
    background: rgba(255, 255, 255, 0.8);
  }
`;

export const InfoBox = styled.div`
  position: relative;
  min-height: 420px;
  padding: 42px 34px 38px;
  border: 2px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
`;

export const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  gap: 18px;

  & + & {
    margin-top: 26px;
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

export const InfoLabel = styled.div`
  color: var(--site-text);
  font-size: 15px;
  font-weight: 900;
  line-height: 1.35;
`;

export const InfoValue = styled.div`
  color: var(--site-text);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.55;
  white-space: pre-wrap;
`;

export const CurriculumBox = styled.div`
  position: relative;
  min-height: 290px;
  padding: 42px 34px 36px;
  border: 2px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
`;

export const CurriculumRow = styled.div`
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr);
  gap: 20px;
  color: var(--site-text);
  font-size: 14px;
  line-height: 1.4;

  & + & {
    margin-top: 20px;
  }
`;

export const Week = styled.strong`
  font-weight: 900;
`;

export const SideBox = styled.div`
  position: relative;
  min-height: 94px;
  padding: 24px 20px 20px;
  border: 2px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
`;

export const LeaderName = styled.strong`
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--site-text);
  font-size: 15px;
  font-weight: 900;

  &::before {
    content: "";
    width: 22px;
    height: 22px;
    border: 2px solid var(--site-border);
    border-radius: 999px;
  }
`;

export const StackList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const StackLine = styled.div`
  display: flex;
  gap: 14px;
  color: var(--site-text);
  font-size: 13px;
  line-height: 1.4;
`;

export const StackLabel = styled.strong`
  width: 64px;
  flex: 0 0 64px;
  font-weight: 900;
`;

export const ApplyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 2px;
`;

export const ApplyButton = styled.button`
  ${buttonPrimary}
  width: 76px;
`;

export const ApplyText = styled.span`
  color: var(--site-text);
  font-size: 12px;
  font-weight: 700;
`;

export const ManageApplicationsButton = styled.button`
  ${buttonSecondary}
  width: 100%;
  margin-top: 4px;
`;

export const EmptyState = styled.div`
  min-height: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
`;

export const BackButton = styled.button`
  ${buttonSecondary}
  min-width: 176px;
`;
