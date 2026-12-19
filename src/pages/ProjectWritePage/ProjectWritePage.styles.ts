import styled from "styled-components";
import { buttonPrimary, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.main`
  min-height: calc(100vh - 70px);
  padding: 58px 24px 78px;
  background: var(--site-background);
  color: var(--site-text);
`;

export const Inner = styled.div`
  width: min(100%, 920px);
  margin: 0 auto;
`;

export const Hero = styled.header`
  text-align: center;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-size: clamp(48px, 7vw, 74px);
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: 0.04em;
`;

export const SectionTitle = styled.h2`
  position: relative;
  width: fit-content;
  margin: 46px 0 12px;
  color: var(--site-text);
  font-size: 30px;
  font-weight: 900;
  line-height: 1;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: -48px;
    bottom: -10px;
    height: 5px;
    background: rgba(255, 255, 255, 0.82);
  }
`;

export const Form = styled.form`
  padding: 42px 34px 48px;
  border: 2px solid var(--site-border);
  border-radius: 6px;
  background: var(--site-highlight);
  box-sizing: border-box;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
  margin-bottom: 28px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

export const Label = styled.label`
  color: var(--site-text);
  font-size: 15px;
  font-weight: 900;
  line-height: 1.4;
`;

export const Input = styled.input`
  width: min(100%, 520px);
  height: 38px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 4px;
  outline: none;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 14px;
  font-weight: 600;
  box-sizing: border-box;

  &::placeholder {
    color: var(--site-muted);
  }

  &:focus {
    border-color: var(--site-text);
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.11);
  }
`;

export const Textarea = styled.textarea`
  width: min(100%, 520px);
  min-height: 92px;
  padding: 12px 14px;
  border: 1px solid transparent;
  border-radius: 4px;
  outline: none;
  resize: vertical;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.5;
  box-sizing: border-box;

  &::placeholder {
    color: var(--site-muted);
  }

  &:focus {
    border-color: var(--site-text);
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.11);
  }
`;

export const FileControl = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 38px;
`;

export const FileButton = styled.label`
  ${buttonSecondary}
  min-width: 132px;

  input {
    display: none;
  }
`;

export const FileName = styled.span`
  min-width: 0;
  color: var(--site-muted);
  font-size: 13px;
  font-weight: 600;
`;

export const SelectRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`;

export const Select = styled.select`
  width: 124px;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--site-border);
  border-radius: 4px;
  outline: none;
  background: var(--site-surface);
  color: var(--site-text);
  font-size: 13px;
  font-weight: 700;

  option {
    color: #20242c;
  }
`;

export const Message = styled.p<{ $type: "error" | "success" }>`
  margin: 10px 0 0 160px;
  color: ${({ $type }) => ($type === "success" ? "var(--site-accent)" : "var(--site-error)")};
  font-size: 13px;
  font-weight: 800;
  line-height: 1.5;

  @media (max-width: 640px) {
    margin-left: 0;
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 28px;
  margin-top: 46px;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 12px;
  }
`;

export const PrimaryButton = styled.button`
  ${buttonPrimary}
  width: 280px;


  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const SecondaryButton = styled.button`
  ${buttonSecondary}
  width: 124px;

  @media (max-width: 640px) {
    width: 100%;
  }
`;
