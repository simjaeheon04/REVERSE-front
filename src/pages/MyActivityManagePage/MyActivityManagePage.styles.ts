import styled from "styled-components";
import { buttonDanger, buttonIcon, buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.section`
  min-height: calc(100vh - 70px);
  padding: 52px 24px 0;
  background: var(--site-background);
`;

export const Frame = styled.div`
  width: min(1360px, 100%);
  min-height: 650px;
  margin: 0 auto;
  padding: 48px 34px 40px;
  border: 1px solid var(--site-border);
`;

export const Hero = styled.div`
  text-align: center;
`;

export const HeroTitle = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-family: "Jersey 25", "Pretendard", sans-serif;
  font-size: clamp(56px, 7vw, 82px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0;
`;

export const HeroText = styled.p`
  margin: 18px 0 0;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.5;
`;

export const SummaryBar = styled.div`
  display: grid;
  grid-template-columns: minmax(180px, 1fr) minmax(220px, 280px);
  align-items: stretch;
  margin-top: 46px;
  border-radius: 24px;
  overflow: hidden;
  background: var(--site-surface);

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const SummaryInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  min-height: 68px;
  padding: 0 28px;
`;

export const SummaryIcon = styled.span`
  color: var(--site-text);
  font-size: 26px;
  line-height: 1;
`;

export const SummaryValue = styled.strong`
  display: block;
  color: var(--site-text);
  font-size: 34px;
  font-weight: 900;
  line-height: 1;
`;

export const SummaryLabel = styled.span`
  display: block;
  margin-top: 4px;
  color: var(--site-text);
  font-size: 18px;
  font-weight: 600;
`;

export const SummaryAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 20px;
`;

export const ActionButton = styled.button`
  ${buttonPrimary}
  width: 100%;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  color: var(--site-text);
  font-size: 14px;
  font-weight: 700;
`;

export const List = styled.div`
  display: grid;
  gap: 14px;
  margin-top: 14px;
`;

export const ItemCard = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  min-height: 86px;
  padding: 0 26px;
  border: 1px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
`;

export const ItemInfo = styled.div`
  min-width: 0;
`;

export const ItemTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 17px;
  font-weight: 900;
`;

export const ItemMeta = styled.p`
  margin: 10px 0 0;
  color: var(--site-muted);
  font-size: 13px;
`;

export const ItemActions = styled.div`
  display: flex;
  gap: 10px;
`;

export const SmallButton = styled.button`
  ${buttonSecondary}
  min-width: 82px;
`;

export const ArrowButton = styled.button`
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  color: var(--site-text);
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
`;

export const EmptyPanel = styled.div`
  margin-top: 14px;
  padding: 30px 24px;
  border: 1px solid var(--site-border);
  color: var(--site-muted);
  font-size: 14px;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(9, 12, 18, 0.24);
`;

export const ModalCard = styled.div`
  position: relative;
  width: min(100%, 460px);
  padding: 28px 28px 24px;
  border: 1px solid #d9d9e1;
  border-radius: 4px;
  background: #ffffff;
  color: #242424;
  box-shadow: 0 16px 48px rgba(15, 18, 28, 0.18);
`;

export const ModalCloseButton = styled.button`
  ${buttonIcon}
  position: absolute;
  top: 12px;
  right: 14px;
`;

export const ModalTitle = styled.h2`
  margin: 0;
  color: #222222;
  font-size: 18px;
  font-weight: 900;
`;

export const ModalText = styled.p`
  margin: 10px 0 0;
  color: #222222;
  font-size: 13px;
  line-height: 1.5;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 22px;
`;

export const ModalSecondaryButton = styled.button`
  ${buttonSecondary}
  min-width: 48px;
`;

export const ModalPrimaryButton = styled.button`
  ${buttonDanger}
  min-width: 48px;
`;
