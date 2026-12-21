import { isAxiosError } from "axios";
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  createProjectPost, updateProjectPost, uploadProjectCover, type ProjectContent,
} from "../../services/projectAPI";

type Cover = { file: File; preview: string; uploadedUrl?: string };

export function useProjectEditor(initial: ProjectContent, projectId?: string) {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initial.projectName);
  const [description, setDescription] = useState(initial.description);
  const [names, setNames] = useState(initial.makers.join(", "));
  const [savedPhoto, setSavedPhoto] = useState(initial.photoUrl);
  const [cover, setCover] = useState<Cover>();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const preview = cover?.preview;
  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const project: ProjectContent = {
    projectName: title.trim(),
    description: description.trim(),
    makers: names.split(/[,，\r\n]/).map((name) => name.trim()).filter(Boolean),
    photoUrl: preview ?? savedPhoto,
  };

  const validationError = !project.projectName || !project.description
    ? "프로젝트 제목과 소개를 입력해 주세요."
    : project.makers.some((name) => name.length > 34)
      ? "만든 사람의 이름은 한 명당 34자까지 입력할 수 있습니다."
      : "";

  function selectCover(file?: File) {
    setError("");
    if (!file) {
      setCover(undefined);
      setSavedPhoto("");
    } else if (!file.type.startsWith("image/")) {
      setError("이미지 파일을 선택해 주세요.");
    } else {
      setCover({ file, preview: URL.createObjectURL(file) });
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSubmitted(true);
    setError("");
    if (validationError) return;

    setSaving(true);
    try {
      let photoUrl = savedPhoto;
      if (cover) {
        photoUrl = cover.uploadedUrl ?? await uploadProjectCover(cover.file);
        // Reuse the uploaded image if saving the project fails and the user retries.
        if (!cover.uploadedUrl) setCover({ ...cover, uploadedUrl: photoUrl });
      }
      const payload = { ...project, photoUrl };
      const result = projectId
        ? await updateProjectPost(projectId, payload)
        : await createProjectPost(payload);
      if (!result.success) {
        setError(result.message || "프로젝트를 저장하지 못했습니다.");
        return;
      }
      navigate("/admin/project-monitoring", { replace: true });
    } catch (cause) {
      const message = isAxiosError(cause) && cause.response?.data?.message;
      setError(typeof message === "string" && message ? message : "저장에 실패했습니다. 다시 시도해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  return {
    title, setTitle, description, setDescription, names, setNames,
    fileName: cover?.file.name, selectCover, project, submit, saving,
    error: error || (submitted ? validationError : ""),
  };
}
