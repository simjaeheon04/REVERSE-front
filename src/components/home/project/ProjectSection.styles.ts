import styled, { css } from "styled-components";
import { Link } from "react-router-dom";
import { Header as HomeHeader } from "../HomeSection.styles";

export const Header = styled(HomeHeader)`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const AllLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  margin-block: -4px;
  color: var(--site-text);
  font-size: clamp(14px, 1.35vw, 16px);
  font-weight: 500;
  text-decoration: none;
  &:hover { color: var(--site-accent); }
  @media (max-width: 360px) {
    font-size: 13px;
    gap: 3px;
  }
`;

export const Gallery = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--home-item-gap);
  list-style: none;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 640px) { grid-template-columns: minmax(0, 1fr); }
`;

export const Frame = styled.span`
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: var(--home-image-radius);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (prefers-reduced-motion: no-preference) {
    img { transition: transform 320ms ease; }
    @media (hover: hover) {
      &:hover img { transform: scale(1.04); }
    }
    :focus-visible > & img { transform: scale(1.04); }
  }
`;

const projectItem = css`
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: #10243f;
  font: inherit;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  overflow-wrap: anywhere;
`;

export const ProjectLink = styled(Link)`${projectItem}`;
export const PreviewButton = styled.button`${projectItem}`;

export const Title = styled.span`
  display: flex;
  align-items: baseline;
  gap: 10px;
  margin-top: clamp(14px, 1.4vw, 18px);
  font-size: clamp(19px, 1.8vw, 22px);
  line-height: 1.3;
  letter-spacing: -.03em;
  strong { font-weight: 750; }
  small {
    color: var(--site-muted);
    font-size: 13px;
    font-weight: 500;
    letter-spacing: .025em;
  }
`;

export const Description = styled.span`
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 5px;
  color: var(--site-muted);
  font-size: clamp(15px, 1.3vw, 16px);
  line-height: 1.55;
  letter-spacing: -.02em;
  word-break: keep-all;
  text-wrap: pretty;
`;

export const Preview = styled.dialog`
  margin: auto;
  width: min(720px, 92vw, max(360px, 90svh));
  max-height: 90svh;
  color: var(--site-text);
  border: 0;
  border-radius: 20px;
  overscroll-behavior: contain;
  &::backdrop { background: #10243f99; }
  img { display: block; width: 100%; }
  div { padding: 24px; }
  h3 { font-size: 24px; }
  p { margin: 12px 0 20px; line-height: 1.65; color: var(--site-muted); }
  form { text-align: right; }
  button {
    background: var(--site-text);
    color: white;
    padding: 12px 22px;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
  }
`;
