import AccountEntry from "../../../components/auth/AccountEntry/AccountEntry";
import SignUpForm from "../../../components/auth/SignUpForm/SignUpForm";

export default function SignUpPage() {
  return (
    <AccountEntry signup>
      <SignUpForm />
    </AccountEntry>
  );
}
