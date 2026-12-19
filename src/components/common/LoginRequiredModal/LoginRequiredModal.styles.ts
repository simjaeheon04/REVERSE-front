import styled from "styled-components";
import { buttonPrimary } from "../../../styles/buttonStyles";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--site-overlay);
  backdrop-filter: blur(4px);
`;

export const Dialog = styled.div`
  width: min(100%, 360px);
  border-radius: 8px;
  border: 1px solid var(--site-border);
  background: #ffffff;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  padding: 32px 28px 26px;
  text-align: center;
`;

export const Title = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.35;
`;

export const Description = styled.p`
  margin: 14px 0 0;
  color: var(--site-muted);
  font-size: 15px;
  font-weight: 500;
  line-height: 1.55;
`;

export const ConfirmButton = styled.button`
  ${buttonPrimary}
  width: 100%;
  margin-top: 28px;
  transition:
    background 0.16s ease,
    transform 0.16s ease;
`;
