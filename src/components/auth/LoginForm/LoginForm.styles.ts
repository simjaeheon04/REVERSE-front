import styled from "styled-components";
import { Switch } from "../AccountEntry/AccountEntry.styles";

export const UtilityRow = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: -6px;
  color: var(--site-muted);
  font-size: 12px;
`;

export const SignUpPrompt = styled(Switch)`
  margin-top: 24px;
  padding-top: 18px;
  border-top: 1px solid var(--site-border);
`;
