import styled from "styled-components";
import { buttonDanger, buttonIcon, buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.section`
  min-height: calc(100vh - 70px);
  padding: 52px 24px 40px;
  background: var(--site-background);
`;

export const Frame = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  padding: 26px 34px 40px;
  border: 1px solid var(--site-border);
`;

export const Hero = styled.div`
  text-align: center;
  padding: 10px 0 28px;
`;

export const HeroTitle = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-size: clamp(54px, 7vw, 78px);
  font-weight: 800;
  line-height: 1;
`;

export const HeroText = styled.p`
  margin: 18px 0 0;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.5;
`;

export const SummaryBar = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $compact }) =>
    $compact ? "1fr minmax(220px, 258px)" : "1fr 1fr minmax(220px, 258px)"};
  align-items: stretch;
  margin-top: 16px;
  border-radius: 24px;
  overflow: hidden;
  background: var(--site-surface);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const SummaryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 70px;
  padding: 0 26px;
  border-right: 1px solid var(--site-border);

  @media (max-width: 900px) {
    border-right: none;
    border-bottom: 1px solid var(--site-border);
  }
`;

export const SummaryIcon = styled.img`
  width: 30px;
  height: 30px;
  object-fit: contain;
  flex-shrink: 0;
`;

export const SummaryTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const SummaryValue = styled.strong`
  color: var(--site-text);
  font-size: 36px;
  font-weight: 800;
  line-height: 1;
`;

export const SummaryLabel = styled.span`
  margin-top: 4px;
  color: var(--site-text);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.2;
`;

export const SummaryAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 14px 20px;
`;

export const WriteActionButton = styled.button`
  ${buttonPrimary}
  width: 100%;
`;

export const WriteActionIcon = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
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

export const Caret = styled.span`
  font-size: 14px;
  line-height: 1;
`;

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 14px;
`;

export const Card = styled.article`
  padding: 34px 28px 30px;
  border: 1px solid var(--site-border);
  border-radius: 6px;
  background: var(--site-surface);
`;

export const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const CardInfo = styled.div`
  min-width: 0;
`;

export const CardTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const CardTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 18px;
  font-weight: 800;
  line-height: 1.3;
`;

export const CategoryChip = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 70px;
  height: 22px;
  padding: 0 8px;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 12px;
  font-weight: 600;
`;

export const AuthorRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
`;

export const AuthorAvatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--site-sky);
  flex-shrink: 0;
`;

export const AuthorTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const AuthorName = styled.span`
  color: var(--site-muted);
  font-size: 13px;
  font-weight: 600;
`;

export const DateText = styled.span`
  color: var(--site-muted);
  font-size: 12px;
`;

export const CardActions = styled.div`
  display: flex;
  gap: 12px;
`;

export const SecondaryButton = styled.button`
  ${buttonSecondary}
  min-width: 116px;
`;

export const EmptyPanel = styled.div`
  margin-top: 14px;
  padding: 28px 24px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
  color: var(--site-muted);
  font-size: 14px;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 400;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(9, 12, 18, 0.32);
`;

export const ModalCard = styled.div`
  position: relative;
  width: min(100%, 582px);
  min-height: 190px;
  padding: 34px 30px 30px;
  border: 1px solid #d9d9e1;
  border-radius: 4px;
  background: #ffffff;
  color: #242424;
  box-shadow: 0 16px 48px rgba(15, 18, 28, 0.18);

  @media (max-width: 768px) {
    min-height: auto;
    padding: 34px 24px 24px;
  }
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
  white-space: nowrap;

  @media (max-width: 640px) {
    font-size: 19px;
    white-space: normal;
  }
`;

export const ModalText = styled.p`
  margin: 16px 0 0;
  color: #222222;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.5;
  white-space: nowrap;

  @media (max-width: 640px) {
    white-space: normal;
  }
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  margin-top: 20px;
`;

export const ModalSecondaryButton = styled.button`
  ${buttonSecondary}
  min-width: 54px;
`;

export const ModalPrimaryButton = styled.button`
  ${buttonDanger}
  min-width: 54px;
`;
