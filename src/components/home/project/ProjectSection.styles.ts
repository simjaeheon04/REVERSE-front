import styled from "styled-components";
import { Link } from "react-router-dom";
import { reveal, type HomeAccent, type RevealProps } from "../HomeSection.styles";

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(18px, 2.4vw, 32px);
  &:has(> :only-child) { grid-template-columns: min(100%, 450px); justify-content: center; }
  &:has(> :nth-child(2):last-child) { grid-template-columns: repeat(2, minmax(0, 420px)); justify-content: center; }
  @media (max-width: 720px) {
    &, &:has(> :nth-child(2):last-child) {
      grid-template-columns: min(100%, 450px);
      gap: 36px;
      justify-content: center;
    }
  }
`;

export const CardItem = styled.article<RevealProps>`
  ${reveal}
`;

export const Frame = styled.div`
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr);
  place-items: center;
  aspect-ratio: 1.55;
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0 12px 30px -18px rgb(25 54 85 / 32%);
  background:
    radial-gradient(ellipse at 50% 65%, #c7e5ff88, transparent 70%),
    linear-gradient(135deg, #eff7ff, #e5f1ff);
`;

export const Image = styled.img<{ $photo: boolean }>`
  --hover-transform: ${({ $photo }) => $photo ? "scale(1.035)" : "translateY(-5px) scale(1.06)"};
  display: block;
  width: 100%;
  height: ${({ $photo }) => $photo ? "100%" : "76%"};
  min-height: 0;
  object-fit: ${({ $photo }) => $photo ? "cover" : "contain"};
  filter: ${({ $photo }) => $photo ? "none" : "drop-shadow(0 12px 8px #204f922a)"};
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 360ms cubic-bezier(.2,.75,.25,1);
  }
`;

export const CardTitle = styled.h3`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  align-items: center;
  margin: 20px 2px 0;
  font-size: clamp(19px, 2vw, 24px);
  font-weight: 700;
  letter-spacing: -.035em;
  line-height: 1.35;
  overflow-wrap: anywhere;
  svg {
    flex: none;
    width: 34px;
    padding: 7px;
    border-radius: 50%;
    color: var(--activity-accent);
    background: color-mix(in srgb, var(--activity-accent) 10%, white);
    @media (prefers-reduced-motion: no-preference) {
      transition: translate .24s ease, color .2s ease, background-color .2s ease;
    }
  }
`;

export const Description = styled.p`
  margin: 8px 2px 0;
  color: var(--site-muted);
  font-size: 15px;
  line-height: 1.7;
  letter-spacing: -.02em;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  text-wrap: balance;
`;

export const CardLink = styled(Link)<{ $accent: HomeAccent }>`
  --activity-accent: var(--home-${({ $accent }) => $accent});
  display: block;
  color: #10243f;
  text-decoration: none;
  border-radius: 20px;
  &:is(:hover, :focus-visible) {
    color: var(--activity-accent);
    svg { color: white; background: var(--activity-accent); }
    @media (prefers-reduced-motion: no-preference) {
      ${Image} { transform: var(--hover-transform); }
      svg { translate: 2px -2px; }
    }
  }
`;

export const MoreLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 28px;
  gap: 0 24px;
  a {
    padding-block: 14px;
    text-decoration: none;
    color: var(--site-accent);
    font-size: 14px;
    font-weight: 600;
    &:hover { text-decoration: underline; }
  }
`;
