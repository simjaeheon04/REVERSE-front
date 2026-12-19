import styled from "styled-components";
import ReverseMark from "../common/ReverseMark";

const Title = styled.h1`
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -.04em;
  color: var(--site-text);
  svg { color: var(--site-accent); width: 1.1em; }
`;

export default function CommunityHeading({ title }: { title: string }) {
  return <Title><ReverseMark />{title}</Title>;
}
