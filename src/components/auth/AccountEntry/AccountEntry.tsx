import type { ReactNode } from "react";
import * as S from "./AccountEntry.styles";

export default function AccountEntry({ signup = false, children }: {
  signup?: boolean;
  children: ReactNode;
}) {
  return (
    <S.Layout>
      <S.Header $product={!signup}>
        {!signup && <S.HeaderBrand to="/">REVERSE<span>.</span></S.HeaderBrand>}
        <S.BackLink to={signup ? "/login" : "/"}>
          {signup ? "← 로그인으로 돌아가기" : "홈으로 돌아가기 ↗"}
        </S.BackLink>
      </S.Header>
      <S.Main $signup={signup}>
        <S.Panel $signup={signup}>
          {signup && <S.Brand to="/">REVERSE<span>.</span></S.Brand>}
          <S.Intro $product={!signup}>
            <h1>{signup ? "회원가입" : "로그인"}</h1>
            {signup && <p>REVERSE에서 함께 배우고 만들어가세요.</p>}
          </S.Intro>
          {children}
        </S.Panel>
      </S.Main>
      <S.Footer>© REVERSE · Namseoul University.</S.Footer>
    </S.Layout>
  );
}
