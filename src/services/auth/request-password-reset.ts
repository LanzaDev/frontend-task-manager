import api from "../api";

interface RequestPasswordResetData {
  email: string;
}

export const requestPasswordReset = async (data: RequestPasswordResetData) => {
  const { data: response } = await api.post("/auth/request-password-reset", data);
  return response;
};
