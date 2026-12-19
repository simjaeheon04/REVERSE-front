import styled from "styled-components";
import { reveal, type RevealProps } from "../HomeSection.styles";

export const MemberList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 38px 16px;
  list-style: none;
  @media (max-width: 620px) {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    max-width: 370px;
    margin-inline: auto;
    gap: 22px;
  }
`;

export const Portrait = styled.img`
  width: 108px;
  height: 108px;
  border-radius: 29%;
  flex: none;
  display: block;
  object-fit: cover;
  object-position: center 18%;
  background: var(--site-surface);
  box-shadow: 0 10px 22px -10px #173e7444;
  @media (max-width: 620px) { width: 72px; height: 72px; }
`;

export const MemberCard = styled.li<RevealProps>`
  ${reveal}
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 0 1 calc((100% - 64px) / 5);
  gap: 22px;
  text-align: center;
  @media (max-width: 1100px) {
    flex-basis: calc((100% - 32px) / 3);
  }
  @media (max-width: 620px) {
    flex-direction: row;
    text-align: left;
    gap: 20px;
  }
  @media (prefers-reduced-motion: no-preference) {
    ${Portrait} { transition: translate .25s ease; }
    &:is(:hover, :focus-within) ${Portrait} { translate: 0 -4px; }
  }
`;

export const MemberInfo = styled.div`
  min-width: 0;
  max-width: 100%;
  overflow-wrap: anywhere;
  line-height: 1.5;
`;
export const Name = styled.h3`
  font-size: 19px;
  letter-spacing: -.03em;
  color: #10243f;
`;
export const Role = styled.p`
  margin-top: 4px;
  font-size: 14px;
  color: #64748b;
  font-weight: 600;
`;
export const Email = styled.a`
  display: inline-block;
  max-width: 100%;
  padding-block: 8px;
  color: var(--site-muted);
  text-decoration: none;
  font-size: 13px;
  &:hover { color: var(--site-accent); text-decoration: underline; }
`;
