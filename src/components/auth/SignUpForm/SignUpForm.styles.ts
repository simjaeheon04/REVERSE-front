import styled from "styled-components";
import { buttonPrimary } from "../../../styles/buttonStyles";

export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

export const FormSection = styled.section`
  display: grid;
  gap: 14px;
  margin-top: 8px;
  padding-top: 20px;
  border-top: 1px solid var(--site-border);
`;

export const SectionTitle = styled.h2`
  font-size: 16px;
  font-weight: 650;
`;

export const TermsList = styled.div`
  display: grid;
  gap: 10px;
  > label {
    padding-bottom: 12px;
    border-bottom: 1px solid var(--site-border);
    font-weight: 650;
  }
`;

export const TermsGroup = styled.div`
  display: grid;
  gap: 10px;
`;

export const CheckItem = styled.label`
  display: flex;
  align-items: center;
  min-height: 26px;
  gap: 10px;
  font-size: 13px;
  cursor: pointer;
  input {
    width: 16px;
    height: 16px;
    flex: none;
    accent-color: var(--site-text);
    cursor: pointer;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgb(38 70 83 / 52%);
`;

export const ModalCard = styled.div`
  width: min(100%, 360px);
  padding: 30px 28px 26px;
  border-radius: 14px;
  background: var(--site-background);
  color: var(--site-text);
  text-align: center;
  box-shadow: 0 22px 46px rgba(0, 0, 0, 0.28);
`;

export const ModalTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 20px;
  font-weight: 800;
  line-height: 1.35;
`;

export const ModalText = styled.p`
  margin: 12px 0 24px;
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
`;

export const ModalConfirmButton = styled.button`
  ${buttonPrimary}
  width: 100%;
`;
