import api from "../api";

interface VerifyResetPayload {
  token?: string;
  code?: string;
}

export const verifyResetPassword = async (data: VerifyResetPayload) => {
  const payload = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined && v !== "")
  );

  const { data: response } = await api.post("/auth/reset-password/verify", payload);
  return response;
};
