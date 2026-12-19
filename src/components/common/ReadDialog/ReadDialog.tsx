import { useEffect, useId, useRef, type ReactNode } from "react";
import styled from "styled-components";
import { buttonSecondary } from "../../../styles/buttonStyles";
import { enterMotion } from "../../../styles/motionStyles";

const Dialog = styled.dialog`
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(660px, calc(100% - 32px));
  max-height: calc(100dvh - 48px);
  padding: clamp(22px, 5vw, 42px);
  overflow: auto;
  border: 1px solid var(--site-border);
  border-radius: var(--site-radius);
  background: var(--site-panel);
  color: var(--site-text);
  line-height: 1.65;
  &::backdrop { background: var(--site-overlay); }
  &[open] { --enter-offset: 8px; ${enterMotion} }
`;
const Heading = styled.div`
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 18px;
  h2 { font-size: clamp(22px, 4vw, 30px); font-weight: 650; letter-spacing: -.03em; overflow-wrap: anywhere; }
`;
const Close = styled.button`
  ${buttonSecondary}
  flex: none;
`;

export default function ReadDialog({ title, onClose, children }: {
  title: string; onClose: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previouslyFocused = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) previouslyFocused.focus();
    };
  }, []);

  return (
    <Dialog ref={ref} aria-labelledby={id} onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <Heading><h2 id={id}>{title}</h2><Close type="button" autoFocus onClick={onClose}>닫기</Close></Heading>
      {children}
    </Dialog>
  );
}
