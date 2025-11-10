import api from "../api";

interface ResetPasswordData {
  password: string;
  token?: string;
  code?: string;
}

export const resetPassword = async (data: ResetPasswordData) => {
  const payload = Object.fromEntries(
    Object.entries(data).filter(([_, v]) => v !== undefined && v !== "")
  );

  const response = await api.post("/auth/reset-password/confirm", payload);
  return response.data;
};
