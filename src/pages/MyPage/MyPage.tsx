import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/common/footer/Footer";
import { useMyPageProfile } from "../../hooks/useMyPageProfile";
import { useAuthStore } from "../../stores/authStore";
import ProfileEditModal from "./ProfileEditModal";
import MyActivityPanel from "./MyActivityPanel";
import type { MyActivityTab } from "../../services/myPageActivityApi";
import * as S from "./MyPage.styles";

type MyPageTab = "overview" | MyActivityTab;
const activityItems: Array<{ label: string; id: MyPageTab }> = [
  { label: "개요", id: "overview" },
  { label: "투표", id: "votes" },
  { label: "게시글", id: "posts" },
  { label: "프로젝트", id: "projects" },
  { label: "스터디", id: "studies" },
];

export default function MyPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeTab, setActiveTab] = useState<MyPageTab>("overview");
  const [isEditing, setIsEditing] = useState(false);
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const userId = useAuthStore((state) => state.userId);
  const userName = useAuthStore((state) => state.userName);
  const roleName = useAuthStore((state) => state.roleName);
  const { profile, isLoading, isSaving, message, errorMessage, clearFeedback, saveIntroduction, savePhoto } = useMyPageProfile(userId);
  const displayName = profile?.userName || userName || userId || "REVERSE";
  const currentRole = profile?.roleName || roleName;
  const displayRole = currentRole === "ADMIN" || currentRole === "SUPER_ADMIN" ? "임원" : "부원";
  const profileImage = profile?.userPhotoUrl;

  return (
    <>
      <S.AccountLayout>
      <S.Page>
        <S.Inner>
          <S.Breadcrumb>계정 설정</S.Breadcrumb>
          <S.ProfileHeader aria-label="내 프로필">
            <S.AvatarButton
              type="button"
              aria-label="프로필 사진 변경"
              title="프로필 사진 변경"
              disabled={!profile || isLoading || isSaving}
              onClick={() => fileInputRef.current?.click()}
            >
              {profileImage && failedImage !== profileImage ? (
                <S.AvatarImage src={profileImage} alt="" onError={() => setFailedImage(profileImage)} />
              ) : displayName.slice(0, 1).toUpperCase()}
            </S.AvatarButton>
            <S.HiddenFile
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (file) void savePhoto(file);
              }}
            />
            <S.Identity>
              <S.NameRow><S.UserName>{displayName}</S.UserName><S.Role>{displayRole}</S.Role></S.NameRow>
              <S.Handle>@{profile?.userId || userId}</S.Handle>
              <S.Introduction>{profile?.userIntroduce || "아직 자기소개가 등록되지 않았습니다."}</S.Introduction>
            </S.Identity>
            <S.EditProfileButton
              type="button"
              aria-haspopup="dialog"
              disabled={!profile || isLoading || isSaving}
              onClick={() => { clearFeedback(); setIsEditing(true); }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="m15 5 4 4M4 20l4-1L20 7l-4-4L4 15z" />
              </svg>
              프로필 수정
            </S.EditProfileButton>
          </S.ProfileHeader>
          <S.ActivityNav role="tablist" aria-label="마이페이지 메뉴">
            {activityItems.map((item, index) => (
              <S.ActivityTab
                key={item.id}
                ref={(element) => { tabRefs.current[index] = element; }}
                id={`mypage-tab-${item.id}`}
                type="button"
                role="tab"
                $active={activeTab === item.id}
                aria-selected={activeTab === item.id}
                aria-controls="mypage-panel"
                tabIndex={activeTab === item.id ? 0 : -1}
                onClick={() => setActiveTab(item.id)}
                onKeyDown={(event) => {
                  let nextIndex: number;
                  if (event.key === "ArrowRight") nextIndex = (index + 1) % activityItems.length;
                  else if (event.key === "ArrowLeft") nextIndex = (index - 1 + activityItems.length) % activityItems.length;
                  else if (event.key === "Home") nextIndex = 0;
                  else if (event.key === "End") nextIndex = activityItems.length - 1;
                  else return;
                  event.preventDefault();
                  setActiveTab(activityItems[nextIndex].id);
                  tabRefs.current[nextIndex]?.focus();
                }}
              >{item.label}</S.ActivityTab>
            ))}
          </S.ActivityNav>
          <S.Overview id="mypage-panel" role="tabpanel" aria-labelledby={`mypage-tab-${activeTab}`} tabIndex={0} aria-busy={activeTab === "overview" && isLoading}>
            {isLoading && activeTab === "overview" && <S.Note role="status">마이페이지 정보를 불러오는 중입니다.</S.Note>}
            {isSaving && !isEditing && <S.Note role="status">프로필 사진을 저장하는 중입니다.</S.Note>}
            {message && <S.SuccessText role="status">{message}</S.SuccessText>}
            {errorMessage && !isEditing && <S.ErrorText role="alert">{errorMessage}</S.ErrorText>}
            {activeTab === "overview" ? <>
            <section aria-labelledby="basic-info-title">
              <S.SectionTitle id="basic-info-title">기본 정보</S.SectionTitle>
              <S.InfoList>
                <S.InfoRow><S.InfoLabel>아이디</S.InfoLabel><S.InfoValue>{profile?.userId || userId || "—"}</S.InfoValue></S.InfoRow>
                <S.InfoRow><S.InfoLabel>이메일</S.InfoLabel><S.InfoValue>{profile?.userEmail || (isLoading ? "불러오는 중" : "미등록")}</S.InfoValue></S.InfoRow>
                <S.InfoRow><S.InfoLabel>MBTI</S.InfoLabel><S.InfoValue>{profile?.userMbti || (isLoading ? "불러오는 중" : "미등록")}</S.InfoValue></S.InfoRow>
              </S.InfoList>
            </section>
            <S.SecuritySection aria-labelledby="account-title">
              <S.SectionTitle id="account-title">계정 관리</S.SectionTitle>
              <S.SecurityRow>
                <div><S.SecurityTitle>비밀번호</S.SecurityTitle></div>
                <S.OutlineLink as={Link} to="/mypage/password">비밀번호 변경</S.OutlineLink>
              </S.SecurityRow>
            </S.SecuritySection>
            </> : <MyActivityPanel key={`${userId}-${activeTab}`} tab={activeTab} userId={userId} />}
          </S.Overview>
        </S.Inner>
      </S.Page>
      <Footer compact />
      </S.AccountLayout>
      {isEditing && <ProfileEditModal introduction={profile?.userIntroduce ?? ""} isSaving={isSaving} errorMessage={errorMessage} onSave={saveIntroduction} onClose={() => setIsEditing(false)} />}
    </>
  );
}
