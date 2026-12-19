import styled from "styled-components";

export const Message = styled.p<{ $type?: "error" | "success" }>`
  margin: 14px 0 0;
  font-size: 13px;
  line-height: 1.4;
  text-align: center;

  color: ${({ $type }) =>
    $type === "error"
      ? "var(--site-error)"
      : $type === "success"
      ? "var(--site-accent)"
      : "var(--site-muted)"};
`;