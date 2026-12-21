import { Link } from "react-router-dom";
import styled from "styled-components";
import { buttonPrimary, buttonQuiet, buttonSecondary } from "../../styles/buttonStyles";

export const Page = styled.main`
  margin: 0 auto;
  max-width: var(--site-shell);
  padding: clamp(36px, 5vw, 64px) var(--site-gutter) 88px;
  line-height: 1.5;
`;

export const Title = styled.h1`
  font-size: clamp(26px, 3vw, 34px);
  letter-spacing: -.04em;
  margin-bottom: 36px;
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 46%);
  align-items: start;
  gap: clamp(36px, 7vw, 100px);
  @media (max-width: 800px) { grid-template-columns: minmax(0, 1fr); }
`;

export const Fields = styled.fieldset`
  min-width: 0;
  border: none;
  display: grid;
  gap: 24px;

  > div { min-width: 0; }
  > div > label {
    display: flex;
    justify-content: space-between;
    margin-bottom: 9px;
    font-size: 15px;
    font-weight: 650;
  }
  small { font-weight: 400; color: var(--site-muted); }
  input:not([type=file]), textarea {
    display: block;
    padding: 12px 14px;
    width: 100%;
    border-radius: 9px;
    border: 1px solid var(--site-border);
    background: var(--site-panel);
    color: var(--site-text);
    font-size: 16px;
    line-height: 1.55;
    resize: vertical;
    &::placeholder { color: var(--site-muted); font-size: 14px; }
  }
`;

export const Upload = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  label {
    ${buttonSecondary}
    position: relative;
    flex-shrink: 0;
    background: var(--site-panel);
    &:focus-within { outline: 2px solid var(--site-accent); outline-offset: 3px; }
  }
  input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
  span {
    font-size: 13px;
    color: var(--site-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  button { ${buttonQuiet} flex-shrink: 0; margin-left: auto; }
`;

export const ErrorText = styled.p`
  color: var(--site-error);
  font-size: 14px;
`;

export const Back = styled(Link)`${buttonSecondary}`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  button { ${buttonPrimary} }
`;

export const Preview = styled.aside`
  max-width: 510px;
  width: 100%;
  justify-self: center;
  > h2 { margin-bottom: 12px; font-size: 15px; font-weight: 650; }
  article { box-shadow: 0 12px 44px rgb(25 54 85 / 9%); }
  @media (min-width: 801px) { position: sticky; top: 100px; }
`;
