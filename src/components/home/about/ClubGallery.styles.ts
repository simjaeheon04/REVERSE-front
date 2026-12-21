import styled from "styled-components";
import { enterMotion } from "../../../styles/motionStyles";

export const Gallery = styled.figure`
  min-width: 0;
  margin: 0;
`;

export const PhotoFrame = styled.div`
  aspect-ratio: 1.78;
  overflow: hidden;
  border-radius: var(--home-image-radius);
  box-shadow: 0 16px 36px -16px #21488242;
  background: var(--site-surface);
`;

export const Photo = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 82%;
  ${enterMotion}
`;

export const BannerCaption = styled.figcaption`
  margin-top: 10px;
  color: var(--site-muted);
  text-align: right;
  font-size: 14px;
  line-height: 1.6;
  overflow-wrap: anywhere;
`;

export const IndicatorList = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  margin-top: 4px;
`;

export const IndicatorButton = styled.button<{ $active: boolean }>`
  display: grid;
  place-items: center;
  width: 32px;
  height: 36px;
  background: transparent;
  border: none;
  cursor: pointer;
  &::after {
    content: "";
    width: ${({ $active }) => $active ? 22 : 8}px;
    height: 8px;
    background: ${({ $active }) => $active ? "var(--site-accent)" : "var(--site-input-border)"};
    border-radius: 8px;
  }
  &:focus-visible { outline-offset: -3px; }
`;
