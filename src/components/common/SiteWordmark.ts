import styled from "styled-components";

export const SiteWordmark = styled.span`
  display: inline-block;
  font: 800 1em/1 Arial, sans-serif;
  letter-spacing: -.04em;
  white-space: nowrap;
  &::after {
    content: "";
    display: inline-block;
    width: .14em;
    height: .14em;
    margin-left: .07em;
    background: #429efa;
    border-radius: 25%;
  }
`;
