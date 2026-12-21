import styled from "styled-components";
import { Intro } from "./About.styles";

export const TeamIntro = styled(Intro)`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0 10px;
  align-items: center;
  p { grid-column: 1 / -1; }
  @media (max-width: 340px) { h1 { font-size: 25px; } }
`;

export const Year = styled.select`
  min-height: 42px;
  padding: 0 12px;
  background: var(--site-panel);
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  color: var(--site-text);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`;

export const Gallery = styled.div`
  display: grid;
  gap: clamp(54px, 6vw, 80px);
  margin-top: clamp(48px, 5vw, 64px);
  text-align: center;
  --portrait: clamp(88px, 9vw, 112px);
  h2 {
    margin-bottom: 24px;
    color: #10243f;
    font-size: clamp(18px, 2vw, 22px);
    letter-spacing: -.035em;
  }
`;

export const Presidents = styled.section`
  --portrait: clamp(110px, 12vw, 144px);
`;

export const Departments = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 54px 24px;
  @media (max-width: 850px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 600px) { grid-template-columns: minmax(0, 1fr); }
`;

export const Row = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 22px clamp(16px, 2vw, 28px);
  justify-content: center;
  list-style: none;
  & + & { margin-top: 24px; }
`;

export const Profile = styled.li`
  flex: 1 1 120px;
  max-width: 210px;
  min-width: 0;
  line-height: 1.5;
  img {
    display: block;
    width: min(100%, var(--portrait));
    aspect-ratio: 3 / 4;
    object-fit: cover;
    object-position: center 20%;
    border-radius: clamp(12px, 1.25vw, 16px);
    background: var(--site-surface);
    margin: 0 auto 12px;
  }
  strong { display: block; font-size: 17px; letter-spacing: -.03em; }
  > span { display: block; font-size: 14px; color: var(--site-muted); margin-top: 3px; }
  a {
    display: inline-flex;
    max-width: 100%;
    min-height: 36px;
    align-items: center;
    gap: 5px;
    padding-block: 6px;
    font-size: 13px;
    line-height: 1.45;
    color: var(--site-muted);
    text-decoration: none;
    svg { flex: none; }
    span { min-width: 0; overflow-wrap: anywhere; }
    &:hover, &:focus-visible { color: var(--site-accent); }
    &:hover span, &:focus-visible span { text-decoration: underline; text-underline-offset: 3px; }
  }
`;
