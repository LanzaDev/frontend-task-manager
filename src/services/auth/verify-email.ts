import api from "../api";

interface VerifyEmailData {
  token?: string;
  code?: string;
}

export const verifyEmail = async (data: VerifyEmailData) => {
  const payload = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined && v !== "")
  );

  const { data: response } = await api.post("/auth/verify-email", payload);
  return response;
};
