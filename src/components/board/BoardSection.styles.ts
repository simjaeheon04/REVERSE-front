import styled, { css } from "styled-components";
import { buttonIcon, buttonPrimary, buttonQuiet, buttonSecondary } from "../../styles/buttonStyles";
import { Link } from "react-router-dom";

const focusRing = css`
  &:focus-visible { outline: 2px solid var(--site-accent); outline-offset: 3px; }
`;

export const Page = styled.main`
  min-height: calc(100svh - 150px);
  background: var(--site-background);
  color: var(--site-text);
  line-height: 1.6;
`;
export const Section = styled.section`
  width: min(calc(100% - 2 * var(--site-gutter)), 980px);
  margin-inline: auto;
  padding-block: clamp(34px, 5vw, 66px) 76px;
`;
export const Filters = styled.div`
  border-bottom: 1px solid var(--site-border);
  @media (max-width: 700px) { border-bottom: none; }
`;
export const WriteButton = styled.button`
  ${buttonPrimary}
  min-height: 42px;
  font-size: 14px;
  border-radius: var(--site-radius);
`;
export const MobileCategory = styled.select`
  display: none;
  @media (max-width: 700px) {
    display: block;
    min-width: 0;
    height: var(--site-control);
    max-width: 100%;
    margin-bottom: 16px;
    padding: 0 10px;
    font-size: 15px;
    font-weight: 650;
    border: 1px solid var(--site-border);
    border-radius: var(--site-radius);
    background: var(--site-panel);
    color: var(--site-text);
  }
`;
export const CategoryList = styled.div`
  display: flex;
  min-height: 46px;
  gap: clamp(18px, 2.4vw, 32px);
  overflow-x: auto;
  scrollbar-width: thin;
  @media (max-width: 700px) { display: none; }
`;
export const CategoryButton = styled.button<{ $active: boolean }>`
  flex: none;
  padding: 0 2px 10px;
  border: 0;
  border-bottom: 3px solid ${({ $active }) => $active ? "var(--site-sky)" : "transparent"};
  background: transparent;
  color: ${({ $active }) => $active ? "var(--site-text)" : "var(--site-muted)"};
  font-size: 15px;
  font-weight: ${({ $active }) => $active ? 750 : 500};
  cursor: pointer;
  &:hover { color: var(--site-accent); }
  &:focus-visible { outline-offset: -2px; }
`;
export const CategoryNote = styled.p`
  margin-top: 12px;
  color: var(--site-muted);
  font-size: 14px;
`;
export const Toolbar = styled.header`
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 12px;
  align-items: center;
  margin-bottom: clamp(24px, 3.5vw, 40px);
  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr) auto;
    row-gap: 24px;
    margin-bottom: 12px;
    ${WriteButton} { grid-area: 1 / 2; }
  }
`;
export const TitleGroup = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 14px;
`;
export const Count = styled.p`
  color: var(--site-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
`;
export const SearchArea = styled.form`
  display: flex;
  align-items: center;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-panel);
  &:focus-within { border-color: var(--site-accent); box-shadow: 0 0 0 3px var(--site-highlight); }
  @media (max-width: 700px) { grid-column: 1 / -1; }
`;
export const Select = styled.select`
  height: 24px;
  padding-inline: 8px;
  border: 0;
  border-right: 1px solid var(--site-border);
  background: transparent;
  color: var(--site-text);
  font-size: 14px;
  cursor: pointer;
  ${focusRing}
`;
export const SearchBox = styled.div`
  display: flex;
  align-items: center;
  height: 40px;
  color: var(--site-muted);
  @media (max-width: 700px) { flex: 1; min-width: 0; }
`;
export const SearchInput = styled.input`
  width: clamp(150px, 17vw, 220px);
  min-width: 0;
  padding: 8px 0 8px 10px;
  border: 0;
  background: transparent;
  color: var(--site-text);
  font: inherit;
  font-size: 14px;
  outline: none;
  &::placeholder { color: var(--site-muted); }
  @media (max-width: 700px) { width: 100%; flex: 1; font-size: 16px; }
`;
export const SearchButton = styled.button`
  ${buttonIcon}
  place-items: center;
  flex-shrink: 0;
`;
export const Results = styled.div`
  min-height: 280px;
  @media (max-width: 700px) { border-top: 1px solid var(--site-border); }
`;
export const PostList = styled.ul`
  list-style: none;
`;
export const PostItem = styled.li`
  border-bottom: 1px solid var(--site-border);
`;
export const PostLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: clamp(14px, 3vw, 32px);
  padding: 24px 0;
  color: var(--site-text);
  text-decoration: none;
  &:is(:hover, :focus-visible) h2 { color: var(--site-accent); }
  ${focusRing}
`;
export const PostCopy = styled.div`
  flex: 1;
  min-width: 0;
`;
export const PostCategory = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--site-accent);
  font-size: 13px;
  font-weight: 650;
  overflow-wrap: anywhere;
`;
export const Pinned = styled.span`
  flex: none;
  padding: 1px 7px;
  border-radius: 5px;
  background: var(--site-highlight);
  color: var(--site-text);
  font-size: 12px;
`;
export const PostTitle = styled.h2`
  margin-top: 4px;
  font-size: clamp(17px, 1.6vw, 20px);
  font-weight: 700;
  letter-spacing: -.025em;
  line-height: 1.45;
  overflow-wrap: anywhere;
`;
export const Excerpt = styled.p`
  margin-top: 6px;
  color: var(--site-muted);
  font-size: 14px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
`;
export const Meta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 3px 12px;
  margin-top: 10px;
  color: var(--site-muted);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
  @media (max-width: 550px) { font-size: 12px; gap: 2px 8px; }
`;
export const Thumbnail = styled.img`
  flex: none;
  width: clamp(80px, 17vw, 168px);
  aspect-ratio: 1.55;
  object-fit: cover;
  border-radius: 10px;
  background: var(--site-surface);
  @media (max-width: 550px) { aspect-ratio: 1; }
`;
export const StatusText = styled.div`
  display: grid;
  justify-items: center;
  gap: 16px;
  padding: 64px 10px;
  color: var(--site-muted);
  font-size: 14px;
  line-height: 1.7;
  text-align: center;
`;
export const RetryButton = styled.button`
  ${buttonSecondary}
`;
export const Pagination = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 30px;
  flex-wrap: wrap;
  @media (max-width: 480px) { gap: 3px; button { min-width: 26px; padding-inline: 5px; } }
`;
export const PageNavButton = styled.button`
  ${buttonQuiet}
  min-width: 36px;
  &:hover:not(:disabled) { color: var(--site-text); }
`;
export const PageNumberButton = styled(PageNavButton)<{ $active: boolean }>`
  border-color: ${({ $active }) => $active ? "var(--site-border)" : "transparent"};
  background: ${({ $active }) => $active ? "var(--site-surface)" : "transparent"};
  color: ${({ $active }) => $active ? "var(--site-text)" : "var(--site-muted)"};
`;
export const PageDots = styled.span`
  color: var(--site-muted);
  font-size: 14px;
`;
