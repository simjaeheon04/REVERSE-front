import styled, { css } from "styled-components";
import { buttonDanger, buttonPrimary, buttonSecondary } from "./buttonStyles";

const focusRing = css`
  &:focus-visible {
    outline: 4px solid var(--site-accent);
    outline-offset: 3px;
  }
`;

export const Page = styled.main`
  min-height: calc(100vh - 120px);
  padding: 48px 32px 88px;
  background: var(--site-background);
  color: var(--site-text);
  font-size: 18px;

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  @media (max-width: 640px) {
    padding: 40px 18px 80px;
  }
`;

export const Shell = styled.div`
  width: min(1440px, 100%);
  margin: 0 auto;
  display: grid;
  gap: 30px;
`;

export const Header = styled.header`
  display: grid;
  gap: 14px;
  padding-bottom: 2px;
`;

export const Eyebrow = styled.span`
  color: var(--site-accent);
  font-size: 17px;
  font-weight: 800;
  letter-spacing: 0;
`;

export const Title = styled.h1`
  margin: 0;
  color: var(--site-text);
  font-size: clamp(44px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: 0;
`;

export const Description = styled.p`
  margin: 0;
  max-width: 1080px;
  color: var(--site-muted);
  font-size: 20px;
  line-height: 1.65;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 30px;
  align-items: start;
`;

export const Card = styled.section`
  display: grid;
  gap: 24px;
  min-width: 0;
  padding: 38px 42px;
  border: 1px solid var(--site-border);
  border-radius: 16px;
  background: var(--site-surface);
  box-shadow: 0 24px 58px rgba(0, 0, 0, 0.26);

  @media (max-width: 640px) {
    padding: 22px;
    gap: 18px;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;

  @media (max-width: 720px) {
    flex-direction: column;
  }
`;

export const CardTitle = styled.h2`
  margin: 0;
  color: var(--site-text);
  font-size: 30px;
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: 0;

  &[as="h3"] {
    font-size: 24px;
  }
`;

export const CardText = styled.p`
  margin: 0;
  color: var(--site-muted);
  font-size: 18px;
  line-height: 1.7;

  code {
    color: var(--site-muted);
  }
`;

export const Form = styled.form`
  display: grid;
  gap: 24px;
`;

export const Field = styled.label`
  display: grid;
  gap: 10px;
  min-width: 0;
`;

export const FieldLabel = styled.span`
  color: var(--site-text);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
`;

const controlBase = css`
  width: 100%;
  min-height: 60px;
  padding: 16px 19px;
  border: 1px solid var(--site-border);
  border-radius: 10px;
  background: var(--site-background);
  color: var(--site-text);
  font-size: 18px;
  line-height: 1.5;

  &::placeholder {
    color: var(--site-muted);
  }

  &:read-only {
    color: var(--site-muted);
    background: var(--site-surface);
  }

  ${focusRing}
`;

export const Input = styled.input`
  ${controlBase}
`;

export const TextArea = styled.textarea`
  ${controlBase}
  min-height: 180px;
  resize: vertical;
`;

export const Select = styled.select`
  ${controlBase}
`;

export const InlineFields = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`;

export const PrimaryButton = styled.button`
  ${buttonPrimary}
  &:hover:not(:disabled) {
    background: var(--site-text);
    border-color: var(--site-text);
  }
`;

export const SecondaryButton = styled.button`
  ${buttonSecondary}
  &:hover:not(:disabled) {
    border-color: var(--site-accent);
    background: var(--site-surface);
  }
`;

export const DangerButton = styled.button`
  ${buttonDanger}
  &:hover:not(:disabled) {
    border-color: rgba(255, 176, 176, 0.62);
    background: var(--site-error-surface);
  }
`;

export const StatusText = styled.p<{ $error?: boolean }>`
  margin: 0;
  padding: 14px 16px;
  border: 1px solid ${({ $error }) => ($error ? "rgba(255, 145, 145, 0.24)" : "rgba(140, 230, 186, 0.22)")};
  border-radius: 10px;
  background: ${({ $error }) => ($error ? "var(--site-error-surface)" : "var(--site-success-surface)")};
  color: ${({ $error }) => ($error ? "var(--site-error)" : "var(--site-accent)")};
  font-size: 17px;
  font-weight: 700;
  line-height: 1.6;
`;

export const PreviewPanel = styled.div`
  display: grid;
  gap: 18px;
  min-width: 0;
`;

export const PreviewImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border: 1px solid var(--site-border);
  border-radius: 12px;
  background: var(--site-surface);
`;

export const EmptyPreview = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 16 / 9;
  padding: 28px;
  border: 1px dashed var(--site-border);
  border-radius: 12px;
  background: var(--site-surface);
  color: var(--site-muted);
  font-size: 18px;
  line-height: 1.6;
  text-align: center;
`;

export const MetaList = styled.dl`
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr);
  gap: 12px 16px;
  margin: 0;
`;

export const MetaLabel = styled.dt`
  color: var(--site-muted);
  font-size: 17px;
`;

export const MetaValue = styled.dd`
  margin: 0;
  color: var(--site-text);
  font-size: 17px;
  line-height: 1.55;
  overflow-wrap: anywhere;
`;

export const CodeBlock = styled.pre`
  max-width: 100%;
  max-height: 320px;
  margin: 0;
  padding: 22px;
  overflow: auto;
  border: 1px solid var(--site-border);
  border-radius: 12px;
  background: var(--site-surface);
  color: var(--site-muted);
  font-size: 16px;
  line-height: 1.75;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
`;

export const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  overflow: hidden;
  border-radius: 12px;

  th,
  td {
    padding: 20px 18px;
    border-bottom: 1px solid var(--site-border);
    text-align: left;
    vertical-align: middle;
    font-size: 17px;
    line-height: 1.55;
  }

  th {
    position: sticky;
    top: 0;
    z-index: 2;
    color: var(--site-muted);
    background: var(--site-surface);
    font-weight: 800;
    white-space: nowrap;
  }

  td {
    color: var(--site-text);
    background: var(--site-surface);
  }

  @media (max-width: 900px) {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
`;

export const StrongText = styled.strong`
  display: block;
  max-width: 440px;
  color: var(--site-text);
  font-size: 18px;
  font-weight: 800;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const EntityName = styled.strong`
  display: block;
  color: var(--site-text);
  font-size: 19px;
  font-weight: 800;
  line-height: 1.35;
`;

export const EntityDescription = styled.span`
  display: block;
  max-width: 440px;
  margin-top: 8px;
  color: var(--site-muted);
  font-size: 16px;
  line-height: 1.55;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 86px;
  min-height: 38px;
  padding: 0 14px;
  border: 1px solid var(--site-border);
  border-radius: 999px;
  background: var(--site-highlight);
  color: var(--site-muted);
  font-size: 16px;
  font-weight: 800;
`;

export const ActionGroup = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;

  ${SecondaryButton},
  ${DangerButton} {
    min-width: 76px;
    min-height: 42px;
    padding: 0 14px;
  }
`;

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
`;

export const PageText = styled.span`
  min-width: 88px;
  color: var(--site-muted);
  font-size: 18px;
  font-weight: 800;
  text-align: center;
`;

export const PageGroup = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 12px;
`;

export const PageDots = styled.span`
  color: var(--site-muted);
  font-size: 17px;
`;

export const PageButton = styled.button<{ $active: boolean }>`
  ${buttonSecondary}
  min-width: 46px;
  min-height: 46px;
  padding: 0 14px;
  border: 1px solid var(--site-border);
  background: ${({ $active }) => ($active ? "var(--site-accent)" : "var(--site-surface)")};
  color: ${({ $active }) => ($active ? "var(--site-background)" : "var(--site-text)")};
`;
