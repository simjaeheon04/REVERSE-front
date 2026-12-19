import styled from "styled-components";
import { buttonDanger, buttonIcon, buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.section`
  min-height: calc(100vh - 70px);
  padding: 4px 2px 0;
  background: var(--site-background);
`;

export const Frame = styled.div`
  min-height: 620px;
  max-width: 1460px;
  margin: 0 auto;
  padding: 36px 36px 108px;
  border: 1px solid var(--site-border);
  box-sizing: border-box;
`;

export const Hero = styled.div`
  text-align: center;
`;

export const HeroTitle = styled.h1`
  margin: 0;
  color: var(--site-muted);
  font-size: clamp(44px, 6.2vw, 74px);
  font-weight: 900;
  line-height: 1;
`;

export const HeroText = styled.p`
  margin: 18px 0 0;
  color: var(--site-text);
  font-size: 12px;
  font-weight: 500;
`;

export const SummaryBar = styled.div`
  display: grid;
  grid-template-columns: 1fr minmax(230px, 300px);
  align-items: stretch;
  margin-top: 34px;
  border-radius: 22px;
  overflow: hidden;
  background: var(--site-surface);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const SummaryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 74px;
  padding: 0 30px;
  border-right: 1px solid var(--site-border);

  @media (max-width: 760px) {
    border-right: none;
    border-bottom: 1px solid var(--site-border);
  }
`;

export const SummaryIcon = styled.img`
  width: 30px;
  height: 30px;
  object-fit: contain;
`;

export const SummaryTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const SummaryValue = styled.strong`
  color: var(--site-text);
  font-size: 26px;
  font-weight: 900;
  line-height: 1;
`;

export const SummaryLabel = styled.span`
  color: var(--site-text);
  font-size: 13px;
  font-weight: 700;
`;

export const SummaryAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 22px;
`;

export const WriteActionButton = styled.button`
  ${buttonPrimary}
  width: 100%;
`;

export const WriteActionIcon = styled.img`
  width: 22px;
  height: 22px;
  object-fit: contain;
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  color: var(--site-text);
  font-size: 13px;
  font-weight: 800;
`;

export const Caret = styled.span`
  font-size: 13px;
  line-height: 1;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 16px;
`;

export const Card = styled.article`
  min-height: 104px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 24px;
  border: 1px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
  box-sizing: border-box;

  @media (max-width: 720px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

export const CardTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
`;

export const CardTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 17px;
  font-weight: 900;
  line-height: 1.35;
`;

export const StatusChip = styled.span<{ $closed?: boolean }>`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 9px;
  background: ${({ $closed }) =>
    $closed ? "rgba(13, 15, 20, 0.72)" : "rgba(255, 255, 255, 0.74)"};
  color: ${({ $closed }) => ($closed ? "#ffffff" : "#62636a")};
  font-size: 12px;
  font-weight: 800;
`;

export const CardMeta = styled.p`
  margin: 8px 0 0;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 700;
`;

export const CardActions = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-left: auto;

  @media (max-width: 720px) {
    width: 100%;
    justify-content: flex-end;
  }
`;

export const SecondaryButton = styled.button`
  ${buttonSecondary}
  min-width: 122px;
`;

export const EmptyPanel = styled.div`
  margin-top: 16px;
  padding: 42px 48px;
  border: 1px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 15px;
  font-weight: 700;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 400;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(9, 12, 18, 0.42);
`;

export const ModalCard = styled.div`
  position: relative;
  width: min(100%, 560px);
  padding: 34px 30px 30px;
  border: 1px solid #d9d9e1;
  border-radius: 4px;
  background: #ffffff;
  color: #242424;
  box-shadow: 0 16px 48px rgba(15, 18, 28, 0.18);
`;

export const ModalCloseButton = styled.button`
  ${buttonIcon}
  position: absolute;
  top: 18px;
  right: 17px;
`;

export const ModalTitle = styled.h2`
  margin: 0;
  padding-right: 36px;
  color: #222222;
  font-size: 24px;
  font-weight: 800;
  line-height: 1.28;
`;

export const ModalText = styled.p`
  margin: 16px 0 0;
  color: #222222;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  margin-top: 24px;
`;

export const ModalSecondaryButton = styled.button`
  ${buttonSecondary}
  min-width: 62px;
`;

export const ModalPrimaryButton = styled.button`
  ${buttonDanger}
  min-width: 62px;
`;
