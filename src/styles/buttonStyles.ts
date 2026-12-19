import { css } from "styled-components";

const control = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: var(--site-control);
  max-width: 100%;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 6px;
  box-shadow: none;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
  text-decoration: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--site-accent);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: .48;
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease, translate 110ms ease;
    &:active:not(:disabled) { translate: 0 1px; }
  }
`;

export const buttonPrimary = css`
  ${control}
  background: var(--site-text);
  color: var(--site-background);
  &:hover:not(:disabled) { background: var(--site-accent); }
  &:active:not(:disabled) { background: color-mix(in srgb, var(--site-accent), black 14%); }
`;

export const buttonSecondary = css`
  ${control}
  border-color: var(--site-border);
  background: transparent;
  color: var(--site-text);
  &:hover:not(:disabled) { background: var(--site-surface); border-color: var(--site-input-border); }
  &:active:not(:disabled) { background: var(--site-highlight); }
`;

export const buttonQuiet = css`
  ${control}
  background: transparent;
  color: var(--site-muted);
  &:hover:not(:disabled) { background: var(--site-surface); color: var(--site-text); }
  &:active:not(:disabled) { background: var(--site-highlight); }
`;

export const buttonDanger = css`
  ${control}
  border-color: color-mix(in srgb, var(--site-error) 30%, var(--site-border));
  background: var(--site-error-surface);
  color: var(--site-error);
  &:hover:not(:disabled) { border-color: var(--site-error); }
  &:active:not(:disabled) { background: color-mix(in srgb, var(--site-error-surface), var(--site-error) 10%); }
`;

export const buttonIcon = css`
  ${buttonQuiet}
  width: var(--site-control);
  padding: 0;
`;
