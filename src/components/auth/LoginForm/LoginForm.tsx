import { useState, type ChangeEvent, type FormEvent } from "react";
import PasswordInput from "../AccountEntry/PasswordInput";
import { Status, TextLink } from "../AccountEntry/AccountEntry.styles";
import * as C from "../FormField/AuthControls.styles";
import FormField from "../FormField/FormField";
import * as S from "./LoginForm.styles";

type LoginValues = {
  id: string;
  password: string;
};

type LoginFormProps = {
  onSubmit: (values: LoginValues) => void | Promise<void>;
  isSubmitting?: boolean;
  submitError?: string | null;
};

export default function LoginForm({
  onSubmit,
  isSubmitting = false,
  submitError = null,
}: LoginFormProps) {
  const [values, setValues] = useState<LoginValues>({
    id: "",
    password: "",
  });

  const handleChange =
    (key: keyof LoginValues) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((prev) => ({
        ...prev,
        [key]: event.target.value,
      }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isSubmitting) await onSubmit(values);
  };

  return (
    <>
      <C.Form onSubmit={handleSubmit}>
        <FormField label="아이디" htmlFor="login-id">
          <C.Input
            id="login-id"
            type="text"
            placeholder="아이디를 입력하세요."
            value={values.id}
            onChange={handleChange("id")}
            autoComplete="username"
            required
          />
        </FormField>

        <FormField label="비밀번호" htmlFor="login-password">
          <PasswordInput
            id="login-password"
            placeholder="비밀번호를 입력하세요."
            value={values.password}
            onChange={handleChange("password")}
            autoComplete="current-password"
            required
          />
        </FormField>

        <S.UtilityRow aria-label="계정 찾기">
          <TextLink to="/find-id">아이디 찾기</TextLink>
          <TextLink to="/find-password">비밀번호 찾기</TextLink>
        </S.UtilityRow>

        {submitError ? <Status $type="error" role="alert">{submitError}</Status> : null}

        <C.PrimaryButton type="submit" disabled={isSubmitting}>
          {isSubmitting ? "로그인 중..." : "로그인"}
        </C.PrimaryButton>
      </C.Form>
      <S.SignUpPrompt>
        아직 회원이 아니신가요? <TextLink to="/signup">회원가입 →</TextLink>
      </S.SignUpPrompt>
    </>
  );
}
