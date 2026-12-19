import styled from "styled-components";
import { buttonPrimary, buttonQuiet } from "../../styles/buttonStyles";

export const HeroSection = styled.section`
  width: 100%;
  min-height: 260px;
  background:
    linear-gradient(135deg, var(--site-highlight), var(--site-success-surface));
`;

export const HeroTextWrap = styled.div`
  min-height: 260px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 62px 20px 34px;
  text-align: center;
  box-sizing: border-box;
`;

export const HeroTitle = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-size: 48px;
  font-weight: 900;
  line-height: 1;
`;

export const HeroDesc = styled.p`
  margin: 28px 0 0;
  color: var(--site-muted);
  font-size: 13px;
  font-weight: 500;
`;

export const HeroRule = styled.div`
  width: min(100%, 640px);
  height: 1px;
  margin-top: 42px;
  background: var(--site-border);
`;

export const Section = styled.section`
  width: 100%;
  min-height: 920px;
  padding: 34px 20px 92px;
  background: var(--site-surface);
  box-sizing: border-box;
`;

export const Inner = styled.div`
  position: relative;
  width: min(100%, 1100px);
  margin: 0 auto;
`;

export const VoteList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 650px;
`;

export const VoteCard = styled.button`
  width: 100%;
  min-height: 86px;
  padding: 0 28px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 22px;
  border: 1px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
  color: var(--site-text);
  text-align: left;
  cursor: pointer;
  box-sizing: border-box;

  &:hover {
    background: var(--site-highlight);
  }
`;

export const VoteInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 22px;
  min-width: 0;
`;

export const VoteTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const VoteIcon = styled.span`
  position: relative;
  width: 22px;
  height: 17px;
  flex: 0 0 auto;
  border: 3px solid var(--site-border);
  border-radius: 5px;
  box-sizing: border-box;

  &::before {
    content: "";
    position: absolute;
    left: 4px;
    right: 4px;
    top: -8px;
    height: 9px;
    border: 3px solid var(--site-border);
    border-bottom: none;
    border-radius: 5px 5px 0 0;
    box-sizing: border-box;
  }
`;

export const VoteTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 15px;
  font-weight: 800;
  line-height: 1.3;
`;

export const VoteMeta = styled.p`
  margin: 0;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 600;
`;

export const StatusBadge = styled.span<{ $status: "active" | "closed" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 22px;
  padding: 0 10px;
  background: ${({ $status }) =>
    $status === "active" ? "var(--site-success-surface)" : "var(--site-surface)"};
  color: ${({ $status }) => ($status === "active" ? "var(--site-accent)" : "var(--site-muted)")};
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
`;

export const Arrow = styled.span`
  width: 10px;
  height: 10px;
  flex: 0 0 auto;
  border-top: 2px solid var(--site-border);
  border-right: 2px solid var(--site-border);
  transform: rotate(45deg);
`;

export const Pagination = styled.div`
  margin-top: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
`;

export const PageNavButton = styled.button`
  ${buttonQuiet}
`;

export const PageGroup = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 14px;
`;

export const PageNumberButton = styled.button<{ $active: boolean }>`
  min-width: 20px;
  height: 20px;
  border: none;
  border-radius: 5px;
  background: ${({ $active }) =>
    $active ? "var(--site-highlight)" : "transparent"};
  color: var(--site-text);
  font-size: 10px;
  cursor: pointer;
`;

export const PageDots = styled.span`
  color: var(--site-muted);
  font-size: 10px;
`;

export const EmptyState = styled.div`
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--site-border);
  border-radius: 4px;
  background: var(--site-surface);
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 800;
`;

export const WriteButton = styled.button`
  ${buttonPrimary}
  position: absolute;
  right: 8px;
  bottom: 12px;
  width: 64px;

  @media (max-width: 760px) {
    position: fixed;
    right: 20px;
    bottom: 24px;
  }
`;

export const WriteIcon = styled.span`
  width: 26px;
  height: 26px;
  position: relative;
  border: 2px solid currentColor;
  border-radius: 4px;
  box-sizing: border-box;

  &::before {
    content: "";
    position: absolute;
    width: 22px;
    height: 3px;
    right: -10px;
    top: 2px;
    background: currentColor;
    transform: rotate(-45deg);
    transform-origin: right center;
    border-radius: 999px;
  }

  &::after {
    content: "";
    position: absolute;
    right: -12px;
    top: -4px;
    width: 7px;
    height: 7px;
    background: currentColor;
    transform: rotate(-45deg);
  }
`;
