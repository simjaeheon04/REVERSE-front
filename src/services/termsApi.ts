import { axiosInstance } from "./axiosInstance";

export type TermsPayload = {
  title: string;
  contents: string;
  isCurrent: boolean;
  sortOrder: number;
  version: string;
  updatedBy: string;
};

export type TermsResponse = TermsPayload & {
  id: number;
};

type TermsApiRecord = TermsPayload & {
  id?: number;
  termsId?: number;
};

const normalizeTerm = (term: TermsApiRecord): TermsResponse | null => {
  const id = term.termsId ?? term.id;
  return typeof id === "number" && Number.isSafeInteger(id) && id > 0 ? { ...term, id } : null;
};

export const getTermsList = async (): Promise<TermsResponse[]> => {
  const response = await axiosInstance.get<TermsApiRecord[]>("/api/terms");
  if (!Array.isArray(response.data)) return [];
  return response.data.flatMap((item) => {
    const term = normalizeTerm(item);
    return term ? [term] : [];
  });
};

export const createTerms = async (
  payload: TermsPayload
): Promise<TermsResponse> => {
  const response = await axiosInstance.post("/api/terms", payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
};

export const updateTerms = async (
  id: number | string,
  payload: TermsPayload
): Promise<TermsResponse> => {
  const response = await axiosInstance.put(`/api/terms/${id}`, payload, {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return response.data;
};

export const deleteTerms = async (id: number | string) => {
  const response = await axiosInstance.delete(`/api/terms/${id}`);
  return response.data;
};
