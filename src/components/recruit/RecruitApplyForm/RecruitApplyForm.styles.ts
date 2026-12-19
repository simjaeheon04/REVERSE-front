import styled from "styled-components";
import { buttonPrimary, buttonSecondary } from "../../../styles/buttonStyles";

export const FormPanel = styled.form`
  width: 100%;
  padding-top: 6px;
  color: var(--site-text);
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 22px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const Field = styled.div`
  min-width: 0;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
`;

export const Input = styled.input`
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--site-border);
  border-radius: 0;
  outline: none;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 14px;

  &:focus {
    border-color: var(--site-text);
    box-shadow: 0 0 0 2px var(--site-sky);
  }
`;

export const Fieldset = styled.fieldset`
  margin: 28px 0 0;
  padding: 0;
  border: none;
`;

export const Legend = styled.legend`
  margin-bottom: 14px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
`;

export const OptionRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px 44px;
`;

export const RadioLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 92px;
  color: var(--site-text);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;

  input {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    accent-color: var(--site-text);
  }
`;

export const EmailGroup = styled.div`
  margin-top: 28px;
`;

export const EmailRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(150px, 1fr);
  align-items: center;
  gap: 12px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 8px;
  }
`;

export const AtSign = styled.span`
  color: var(--site-muted);
  font-size: 14px;
  font-weight: 700;

  @media (max-width: 640px) {
    display: none;
  }
`;

export const Select = styled.select`
  width: 100%;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--site-border);
  border-radius: 0;
  outline: none;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 13px;

  option {
    color: #1e2430;
  }
`;

export const DomainControl = styled.div`
  position: relative;
  width: 100%;
  height: 34px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);

  &:focus-within {
    border-color: var(--site-text);
    box-shadow: 0 0 0 2px var(--site-sky);
  }
`;

export const DomainInput = styled.input`
  width: 100%;
  height: 100%;
  padding: 0 38px 0 10px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--site-text);
  font-size: 13px;
`;

export const DomainSelectButton = styled.button`
  width: 100%;
  height: 100%;
  padding: 0 38px 0 10px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--site-text);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
`;

export const DomainArrowButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  width: 34px;
  height: 100%;
  padding: 0;
  border: none;
  border-left: 1px solid var(--site-border);
  background: transparent;
  cursor: pointer;
`;

export const DomainArrow = styled.span`
  display: block;
  width: 0;
  height: 0;
  margin: 0 auto;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 5px solid var(--site-muted);
`;

export const DomainMenu = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: -1px;
  right: -1px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
  box-shadow: 0 10px 18px rgba(0, 0, 0, 0.18);
`;

export const DomainOption = styled.button`
  width: 100%;
  height: 30px;
  padding: 0 10px;
  border: none;
  background: transparent;
  color: var(--site-text);
  font-size: 12px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: var(--site-surface);
    color: var(--site-text);
  }
`;

export const DateInput = styled(Input)`
  max-width: 220px;
  color-scheme: light;

  @media (max-width: 640px) {
    max-width: none;
  }
`;

export const InterviewScheduleRow = styled.div`
  display: grid;
  grid-template-columns: 260px minmax(220px, 1fr);
  align-items: start;
  gap: 24px;
  margin-top: 24px;

  > div {
    margin-top: 0;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const InterviewTimeField = styled.div`
  min-width: 0;
`;

export const InterviewTimeLabel = styled.p`
  margin: 0 0 8px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
`;

export const InterviewTimeControl = styled.div`
  position: relative;
  width: 100%;
  height: 34px;
  border: 1px solid var(--site-border);
  background: var(--site-surface);

  &:focus-within {
    border-color: var(--site-text);
    box-shadow: 0 0 0 2px var(--site-sky);
  }
`;

export const InterviewTimeSelectButton = styled.button`
  width: 100%;
  height: 100%;
  padding: 0 38px 0 10px;
  border: none;
  outline: none;
  background: transparent;
  color: var(--site-text);
  font-size: 13px;
  text-align: left;
  cursor: pointer;
`;

export const InterviewTimeArrowButton = styled.button`
  position: absolute;
  top: 0;
  right: 0;
  width: 34px;
  height: 100%;
  padding: 0;
  border: none;
  border-left: 1px solid var(--site-border);
  background: transparent;
  cursor: pointer;
`;

export const InterviewTimeArrow = styled.span`
  display: block;
  width: 0;
  height: 0;
  margin: 0 auto;
  border-left: 4px solid transparent;
  border-right: 4px solid transparent;
  border-top: 5px solid var(--site-muted);
`;

export const InterviewTimeMenu = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: -1px;
  right: -1px;
  z-index: 20;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--site-border);
  background: var(--site-surface);
  box-shadow: 0 10px 18px rgba(0, 0, 0, 0.18);
`;

export const InterviewTimeOption = styled.button`
  width: 100%;
  height: 30px;
  padding: 0 10px;
  border: none;
  background: transparent;
  color: var(--site-text);
  font-size: 12px;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: var(--site-surface);
    color: var(--site-text);
  }
`;

export const AgreeLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  margin-top: 24px;
  color: var(--site-muted);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  cursor: pointer;

  input {
    width: 12px;
    height: 12px;
    accent-color: var(--site-text);
  }
`;

export const ErrorMessage = styled.p`
  margin: 8px 0 0;
  color: var(--site-error);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.4;
`;

export const SubmitButton = styled.button`
  ${buttonPrimary}
  width: min(190px, 100%);
  margin: 24px auto 0;
  transition:
    transform 0.2s ease,
    filter 0.2s ease;
`;

export const ModalText = styled.p`
  color: var(--site-muted);
  font-size: 14px;
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 14px;
  margin-top: 20px;
`;

export const ModalSecondaryButton = styled.button`
  ${buttonSecondary}
  &:hover:not(:disabled) { background: var(--site-surface); }
`;

export const ModalPrimaryButton = styled(ModalSecondaryButton)`
  ${buttonPrimary}
  &:hover:not(:disabled) { background: var(--site-accent); }
`;
