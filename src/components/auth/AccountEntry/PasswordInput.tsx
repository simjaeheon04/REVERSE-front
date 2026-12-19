import { useState, type ComponentPropsWithoutRef } from "react";
import { Input } from "../FormField/AuthControls.styles";
import { PasswordToggle, PasswordWrap } from "./AccountEntry.styles";

export default function PasswordInput({ id, ...props }: Omit<ComponentPropsWithoutRef<"input">, "type">) {
  const [visible, setVisible] = useState(false);
  return (
    <PasswordWrap>
      <Input {...props} id={id} type={visible ? "text" : "password"} />
      <PasswordToggle type="button" aria-controls={id} aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
        onClick={() => setVisible((value) => !value)}>
        {visible ? "숨기기" : "보기"}
      </PasswordToggle>
    </PasswordWrap>
  );
}
