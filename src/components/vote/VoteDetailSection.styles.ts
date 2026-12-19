import styled from "styled-components";
import { buttonIcon, buttonPrimary, buttonQuiet, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.main`
  min-height: calc(100vh - 70px);
  padding: 62px 20px 108px;
  background: var(--site-background);
  color: var(--site-text);
`;

export const Inner = styled.div`
  width: min(100%, 930px);
  margin: 0 auto;
`;

export const Header = styled.header`
  text-align: center;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
`;

export const Rule = styled.div`
  width: min(100%, 612px);
  height: 1px;
  margin: 38px auto 42px;
  background: var(--site-border);
`;

export const Panel = styled.section`
  padding: 12px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
`;

export const PanelInner = styled.div`
  position: relative;
  min-height: 540px;
  padding: 24px 38px 44px;
  border: 1px solid var(--site-border);
  box-sizing: border-box;
`;

export const CloseButton = styled.button`
  ${buttonIcon}
  position: absolute;
  top: 2px;
  right: 8px;
`;

export const AlertBar = styled.div`
  height: 48px;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 26px;
  border: 1px solid var(--site-border);
  border-radius: 22px;
  background: var(--site-highlight);
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 700;
  box-sizing: border-box;
`;

export const BellIcon = styled.span`
  width: 16px;
  height: 16px;
  position: relative;
  flex: 0 0 auto;
  border: 2px solid var(--site-border);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
  border-bottom: none;
  box-sizing: border-box;

  &::before {
    content: "";
    position: absolute;
    left: 5px;
    bottom: -5px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--site-accent);
  }

  &::after {
    content: "";
    position: absolute;
    left: -3px;
    right: -3px;
    bottom: -2px;
    height: 2px;
    background: var(--site-accent);
    border-radius: 999px;
  }
`;

export const MetaRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin: 30px 8px 10px;
`;

export const VoteTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 22px;
  font-weight: 900;
`;

export const Author = styled.span`
  color: var(--site-muted);
  font-size: 13px;
  font-weight: 700;
`;

export const Content = styled.p`
  margin: 0 8px 18px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.6;
`;

export const Underline = styled.div`
  height: 3px;
  margin: 0 0 20px;
  background: var(--site-border);
`;

export const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const OptionButton = styled.button<{ $selected: boolean }>`
  width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 16px;
  border: 1px solid var(--site-border);
  border-radius: 6px;
  background: ${({ $selected }) =>
    $selected ? "var(--site-highlight)" : "var(--site-surface)"};
  color: var(--site-text);
  font-size: 15px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;

  &:disabled {
    cursor: default;
  }
`;

export const OptionText = styled.span`
  min-width: 0;
  flex: 1;
`;

export const OptionCount = styled.span`
  color: var(--site-muted);
  font-size: 13px;
  font-weight: 800;
  white-space: nowrap;
`;

export const CheckCircle = styled.span<{ $selected: boolean }>`
  width: 16px;
  height: 16px;
  position: relative;
  flex: 0 0 auto;
  border: 1px solid var(--site-border);
  border-radius: 50%;
  background: ${({ $selected }) => ($selected ? "var(--site-accent)" : "transparent")};
  box-sizing: border-box;

  &::after {
    content: "";
    position: absolute;
    left: 4px;
    top: 3px;
    width: 6px;
    height: 4px;
    border-left: 2px solid ${({ $selected }) => ($selected ? "#7f778c" : "var(--site-border)")};
    border-bottom: 2px solid ${({ $selected }) => ($selected ? "#7f778c" : "var(--site-border)")};
    transform: rotate(-45deg);
  }
`;

export const SubmitButton = styled.button`
  ${buttonPrimary}
  width: min(100%, 330px);
`;

export const FooterActions = styled.div`
  position: relative;
  min-height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 56px;
`;

export const AuthorActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 18px;

  @media (max-width: 640px) {
    justify-content: center;
  }
`;

export const ActionButton = styled.button`
  ${buttonSecondary}
  width: 146px;
`;

export const CompletedMessage = styled.div`
  width: min(100%, 410px);
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 13px;
  font-weight: 800;
`;

export const ParticipantButton = styled.button`
  ${buttonQuiet}
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  min-width: 92px;

  @media (max-width: 720px) {
    position: static;
    transform: none;
    margin-left: auto;
  }
`;

export const ParticipantArrow = styled.span`
  width: 9px;
  height: 9px;
  border-top: 2px solid var(--site-border);
  border-right: 2px solid var(--site-border);
  transform: rotate(45deg);
`;

export const StateMessage = styled.div`
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 800;
`;
