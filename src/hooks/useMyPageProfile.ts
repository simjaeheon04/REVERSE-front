import { useEffect, useState } from "react";
import {
  getMyPageProfile,
  updateMyPageIntroduce,
  updateMyPagePhoto,
  type MyPageProfile,
} from "../services/userApi";

export function useMyPageProfile(userId: string | null) {
  const [profile, setProfile] = useState<MyPageProfile | null>(null);
  const [isLoading, setIsLoading] = useState(Boolean(userId));
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    setIsLoading(true);
    setProfile(null);
    setErrorMessage("");
    void getMyPageProfile(userId)
      .then((result) => { if (!cancelled) setProfile(result); })
      .catch(() => {
        if (!cancelled) setErrorMessage("마이페이지 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.");
      })
      .finally(() => { if (!cancelled) setIsLoading(false); });
    return () => { cancelled = true; };
  }, [userId]);

  const clearFeedback = () => {
    setMessage("");
    setErrorMessage("");
  };

  const saveIntroduction = async (value: string): Promise<boolean> => {
    if (!profile || isSaving) return false;
    const userIntroduce = value.trim() || "나의 소개를 입력해 주세요.";
    clearFeedback();
    setIsSaving(true);
    try {
      await updateMyPageIntroduce({ userIntroduce });
      setProfile((previous) => previous ? { ...previous, userIntroduce } : previous);
      setMessage("자기소개가 수정되었습니다.");
      return true;
    } catch {
      setErrorMessage("자기소개를 저장하지 못했습니다. 다시 시도해 주세요.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const savePhoto = async (file: File) => {
    if (!profile || isSaving) return;
    clearFeedback();
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setErrorMessage("JPG 또는 PNG 이미지를 선택해 주세요.");
      return;
    }
    setIsSaving(true);
    try {
      const result = await updateMyPagePhoto(file);
      setProfile((previous) => previous ? { ...previous, userPhotoUrl: result.attachedUrl ?? "" } : previous);
      setMessage("프로필 사진이 변경되었습니다.");
    } catch {
      setErrorMessage("프로필 사진을 변경하지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setIsSaving(false);
    }
  };

  return { profile, isLoading, isSaving, message, errorMessage, clearFeedback, saveIntroduction, savePhoto };
}
