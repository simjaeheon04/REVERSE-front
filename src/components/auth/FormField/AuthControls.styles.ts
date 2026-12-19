import styled from "styled-components";
import { buttonPrimary, buttonQuiet, buttonSecondary } from "../../../styles/buttonStyles";

export const Form = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const Input = styled.input`
  width: 100%;
  height: 36px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid var(--site-border);
  background: rgba(255, 255, 255, 0.88);
  color: #222222;
  font-size: 12px;
  outline: none;
  margin-top: 10px;
  margin-bottom: 10px;

  &::placeholder {
    color: var(--site-muted);
  }

  &:focus {
    border-color: var(--site-accent);
  }
`;

export const Select = styled.select`
  width: 100%;
  min-width: 0;
  height: 32px;
  padding: 0 10px;
  border-radius: 10px;
  border: 1px solid var(--site-input-border);
  background: #ffffff;
  color: var(--site-muted);
  font-size: 10px;
  outline: none;
  margin-top: 10px;
  margin-bottom: 10px;

  option {
    color: #111111;
  }

  &:focus {
    border-color: var(--site-accent);
  }
`;

export const PrimaryButton = styled.button`
  ${buttonPrimary}
  width: 100%;
  margin-top: 34px;
`;

export const GhostButton = styled.button`
  ${buttonSecondary}
  width: 100%;
  white-space: nowrap;
  margin-top: 10px;
  margin-bottom: 10px;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 140px;
  gap: 12px;
  align-items: center;
`;

export const EmailRow = styled.div`
  display: grid;
  grid-template-columns: 140px 20px minmax(0, 1fr) 140px;
  gap: 12px;
  align-items: center;
`;

export const At = styled.span`
  text-align: center;
  color: var(--site-text);
  font-size: 10px;
  font-weight: 300;
`;

export const TextButton = styled.button`
  ${buttonQuiet}
`;

export const Message = styled.p<{ $type?: "error" | "success" }>`
  margin: 12px 0 0;
  color: ${({ $type }) =>
    $type === "error"
      ? "var(--site-error)"
      : $type === "success"
      ? "var(--site-accent)"
      : "var(--site-muted)"};
  font-size: 13px;
  line-height: 1.4;
  text-align: center;
`;

export const FieldMessage = styled.p<{ $type?: "error" | "success" }>`
  margin: -2px 0 12px;
  color: ${({ $type }) =>
    $type === "error"
      ? "var(--site-error)"
      : $type === "success"
      ? "var(--site-accent)"
      : "var(--site-muted)"};
  font-size: 12px;
  line-height: 1.45;
`;
