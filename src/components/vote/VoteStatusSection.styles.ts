import styled from "styled-components";
import { buttonIcon } from "../../styles/buttonStyles";

export const Page = styled.main`
  min-height: calc(100vh - 70px);
  padding: 74px 20px 112px;
  background: var(--site-background);
  color: var(--site-text);
`;

export const Inner = styled.div`
  width: min(100%, 860px);
  margin: 0 auto;
`;

export const Header = styled.header`
  text-align: center;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-size: 42px;
  font-weight: 800;
  line-height: 1;
`;

export const Rule = styled.div`
  width: min(100%, 620px);
  height: 1px;
  margin: 38px auto 44px;
  background: var(--site-border);
`;

export const Panel = styled.section`
  width: min(100%, 820px);
  margin: 0 auto;
  padding: 12px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
`;

export const PanelInner = styled.div`
  position: relative;
  min-height: 390px;
  padding: 30px 34px 34px;
  border: 1px solid var(--site-border);
  box-sizing: border-box;
`;

export const CloseButton = styled.button`
  ${buttonIcon}
  position: absolute;
  top: 2px;
  right: 8px;
`;

export const VoteTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 22px;
  font-weight: 900;
`;

export const Underline = styled.div`
  height: 3px;
  margin: 22px 0 30px;
  background: var(--site-border);
`;

export const ResultList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ResultRow = styled.div`
  min-height: 66px;
  display: grid;
  grid-template-columns: 132px 66px minmax(0, 1fr);
  align-items: center;
  border: 1px solid var(--site-border);
  background: var(--site-surface);

  @media (max-width: 720px) {
    grid-template-columns: 108px 56px minmax(0, 1fr);
    padding: 16px;
  }
`;

export const OptionPill = styled.span`
  justify-self: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  max-width: 104px;
  min-width: 70px;
  height: 30px;
  padding: 0 12px;
  border-radius: 12px;
  background: var(--site-highlight);
  color: var(--site-text);
  font-size: 14px;
  font-weight: 900;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  box-sizing: border-box;
`;

export const Count = styled.span`
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 1px solid var(--site-border);
  color: var(--site-text);
  font-size: 15px;
  font-weight: 900;
`;

export const Members = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 26px;
  min-width: 0;
  padding: 0 32px;

  @media (max-width: 720px) {
    gap: 12px;
    padding: 0 0 0 14px;
  }
`;

export const EmptyText = styled.span`
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 800;
`;

export const AnonymousText = styled.span`
  color: var(--site-text);
  font-size: 14px;
  font-weight: 900;
`;

export const Member = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--site-text);
  font-size: 13px;
  font-weight: 800;
`;

export const AvatarImage = styled.img`
  width: 28px;
  height: 28px;
  border: 2px solid var(--site-border);
  border-radius: 50%;
  background: var(--site-surface);
  box-sizing: border-box;
  object-fit: cover;
`;

export const StateMessage = styled.div`
  min-height: 260px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 800;
`;
