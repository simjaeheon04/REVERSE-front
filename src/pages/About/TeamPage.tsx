import { useState } from "react";
import Footer from "../../components/common/footer/Footer";
import defaultAvatar from "../../components/home/executive/default-avatar.svg";
import { useExecutiveTeams } from "../../hooks/useExecutiveTeams";
import type { OfficerResponse } from "../../services/officerApi";
import { groupByTerm, groupTeam } from "./team";
import * as A from "./About.styles";
import * as S from "./TeamPage.styles";

function Profile({ person }: { person: OfficerResponse }) {
  const [failed, setFailed] = useState<string>();
  const photo = person.photoUrl?.trim();
  const email = person.email?.trim();
  const domainStart = email?.lastIndexOf("@") ?? -1;
  return (
    <S.Profile>
      <img src={photo && failed !== photo ? photo : defaultAvatar} alt=""
        onError={() => setFailed(photo)} />
      <strong>{person.name}</strong>
      {person.role && <span>{person.role}</span>}
      {email && (
        <a href={`mailto:${email}`} aria-label={`${person.name}에게 이메일 보내기 ${email}`}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor"
            strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m4 6 8 6 8-6" />
          </svg>
          <span>
            {domainStart > 0 ? <>{email.slice(0, domainStart)}<wbr />{email.slice(domainStart)}</> : email}
          </span>
        </a>
      )}
    </S.Profile>
  );
}

function Profiles({ people }: { people: OfficerResponse[] }) {
  if (!people.length) return null;
  return (
    <S.Row>
      {people.map((person) => (
        <Profile key={person.officerId ?? person.id ?? person.email} person={person} />
      ))}
    </S.Row>
  );
}

export default function TeamPage() {
  const { officers, isLoading, hasError } = useExecutiveTeams();
  const [selection, setSelection] = useState("");
  const terms = groupByTerm(officers);
  const [term, team] = terms.find(([label]) => label === selection) ?? terms[0] ?? ["", []];
  const { presidents, departments } = groupTeam(team);

  return (
    <>
      <A.Page>
        <A.Inner>
          <S.TeamIntro>
            <h1>Our Team</h1>
            {term && (
              <S.Year value={term} aria-label="운영진 연도 선택" onChange={(event) => setSelection(event.target.value)}>
                {terms.map(([label]) => <option key={label}>{label}</option>)}
              </S.Year>
            )}
            <p>REVERSE를 이끌어가는 운영진을 소개합니다.</p>
          </S.TeamIntro>
          {isLoading || hasError || !team.length ? (
            <A.Status role="status">
              {isLoading ? "운영진 정보를 불러오는 중입니다."
                : hasError ? "운영진 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
                  : "등록된 운영진 정보가 없습니다."}
            </A.Status>
          ) : (
            <S.Gallery>
              {presidents.length > 0 && (
                <S.Presidents>
                  <h2>회장단</h2>
                  <Profiles people={presidents} />
                </S.Presidents>
              )}
              {departments.length > 0 && (
                <S.Departments>
                  {departments.map(({ name, heads, staff }) => (
                    <section key={name}>
                      <h2>{name}</h2>
                      <Profiles people={heads} />
                      <Profiles people={staff} />
                    </section>
                  ))}
                </S.Departments>
              )}
            </S.Gallery>
          )}
        </A.Inner>
      </A.Page>
      <Footer />
    </>
  );
}
