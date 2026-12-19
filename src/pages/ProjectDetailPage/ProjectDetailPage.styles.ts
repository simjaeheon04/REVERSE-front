import styled from "styled-components";
import { buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.main`
  min-height: calc(100vh - 70px);
  padding: 58px 24px 68px;
  background: var(--site-background);
  color: var(--site-text);
`;

export const Inner = styled.div`
  width: min(100%, 1128px);
  margin: 0 auto;
`;

export const HeroSection = styled.section``;

export const ProjectTitle = styled.h1`
  margin: 0 0 42px;
  color: var(--site-muted);
  font-size: clamp(48px, 6vw, 76px);
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.04em;
`;

export const HeroImage = styled.img`
  display: block;
  width: 100%;
  height: clamp(320px, 43vw, 510px);
  object-fit: cover;
`;

export const ProjectInfoLabel = styled.div`
  margin-top: 28px;
  padding-top: 2px;
  border-top: 1px solid var(--site-border);
  color: var(--site-accent);
  font-size: 16px;
  font-weight: 700;
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 240px;
  gap: 36px;
  margin-top: 36px;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const SectionTitle = styled.h2`
  position: relative;
  width: fit-content;
  margin: 0 0 10px;
  color: var(--site-text);
  font-size: 31px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.04em;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: -36px;
    bottom: -10px;
    height: 6px;
    background: rgba(255, 255, 255, 0.78);
  }
`;

export const IntroductionSection = styled.section``;

export const IntroductionBox = styled.div`
  min-height: 430px;
  padding: 44px 40px 42px;
  border: 2px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-highlight);
  box-sizing: border-box;
`;

export const InfoRow = styled.div`
  display: grid;
  grid-template-columns: 118px minmax(0, 1fr);
  gap: 18px;
  margin-bottom: 34px;

  &:last-child {
    margin-bottom: 0;
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
    gap: 8px;
    margin-bottom: 24px;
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
  line-height: 1.45;
  white-space: pre-wrap;
`;

export const LeaderSection = styled.aside``;

export const LeaderCard = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 96px;
  padding: 20px 22px;
  border: 2px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
  box-sizing: border-box;
`;

export const LeaderIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 2px solid var(--site-border);
  border-radius: 999px;
  color: var(--site-text);
  font-size: 8px;
  font-weight: 900;
  white-space: nowrap;
`;

export const LeaderName = styled.strong`
  color: var(--site-text);
  font-size: 16px;
  font-weight: 900;
`;

export const ApplyRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 34px;
  padding-left: 8px;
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

export const NotFoundBox = styled.div`
  min-height: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  color: var(--site-text);
`;

export const BackButton = styled.button`
  ${buttonSecondary}
  min-width: 180px;
`;
