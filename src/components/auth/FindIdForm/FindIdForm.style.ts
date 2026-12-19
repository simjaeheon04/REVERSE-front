import styled from "styled-components";
import { buttonPrimary } from "../../../styles/buttonStyles";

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

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 24px;
  background: var(--site-surface);
`;

export const ModalCard = styled.div`
  width: min(100%, 360px);
  padding: 30px 28px 26px;
  border-radius: 14px;
  background: #ffffff;
  color: #222631;
  text-align: center;
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.28);
`;

export const ModalTitle = styled.h2`
  margin: 0;
  color: #252936;
  font-size: 20px;
  font-weight: 800;
  line-height: 1.35;
`;

export const ModalText = styled.p`
  margin: 14px 0 10px;
  color: rgba(37, 41, 54, 0.68);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
`;

export const FoundUserId = styled.p`
  margin: 0 0 24px;
  padding: 12px 14px;
  border-radius: 10px;
  background: #f2f4fb;
  color: #20242d;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.4;
  word-break: break-all;
`;

export const ModalConfirmButton = styled.button`
  ${buttonPrimary}
  width: 100%;
`;
