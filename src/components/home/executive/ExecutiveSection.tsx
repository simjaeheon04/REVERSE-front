import { useState } from "react";
import type { OfficerResponse } from "../../../services/officerApi";
import { useExecutiveTeams } from "../../../hooks/useExecutiveTeams";
import useScrollReveal from "../../../hooks/useScrollReveal";
import { Header, Heading, Inner, Section, Status } from "../HomeSection.styles";
import defaultAvatar from "./default-avatar.svg";
import * as S from "./ExecutiveSection.styles";

function MemberProfile({ member, order }: { member: OfficerResponse; order: number }) {
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const photo = member.photoUrl?.trim();
  const hasPhoto = photo && photo !== failedPhoto;
  const { ref, isVisible } = useScrollReveal<HTMLLIElement>();
  const position = [member.department, member.role].filter(Boolean).join(" · ");

  return (
    <S.MemberCard ref={ref} $revealed={isVisible} $order={order}>
      <S.Portrait
        src={hasPhoto ? photo : defaultAvatar}
        alt=""
        loading="lazy"
        onError={hasPhoto ? () => setFailedPhoto(photo) : undefined}
      />
      <S.MemberInfo>
        <S.Name>{member.name}</S.Name>
        {position && <S.Role>{position}</S.Role>}
        {member.email && <S.Email href={`mailto:${member.email}`}>{member.email}</S.Email>}
      </S.MemberInfo>
    </S.MemberCard>
  );
}

export default function ExecutiveSection() {
  const { officers, isLoading, hasError } = useExecutiveTeams();
  return (
    <Section id="officer-intro" aria-labelledby="officers-title">
      <Inner>
        <Header>
          <Heading id="officers-title">Our Team</Heading>
          <p>REVERSE를 함께 만들어가는 운영진입니다.</p>
        </Header>
        {isLoading || hasError || officers.length === 0 ? (
          <Status role="status">
            {isLoading ? "운영진 정보를 불러오는 중입니다."
              : hasError ? "운영진 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."
                : "등록된 운영진 정보가 없습니다."}
          </Status>
        ) : (
          <S.MemberList>
            {officers.map((member, index) => (
              <MemberProfile key={member.officerId ?? member.id ?? member.email} member={member} order={index} />
            ))}
          </S.MemberList>
        )}
      </Inner>
    </Section>
  );
}
