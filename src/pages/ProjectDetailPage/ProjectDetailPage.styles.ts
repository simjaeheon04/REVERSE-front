import { Link } from "react-router-dom";
import styled from "styled-components";

export const Page = styled.main`
  width: min(510px, 100% - 32px);
  margin: clamp(32px, 5vw, 64px) auto 80px;
  article { box-shadow: 0 12px 44px rgb(25 54 85 / 9%); }
`;

export const Back = styled(Link)`
  display: inline-block;
  margin-bottom: 18px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--site-muted);
  text-decoration: none;
  &:hover { color: var(--site-accent); }
`;
