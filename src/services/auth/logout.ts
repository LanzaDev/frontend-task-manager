import api from "../api";

interface LogoutData {
  userId: string;
  refreshToken: string;
}

export const logoutService = async (data: LogoutData) => {
  const response = await api.post("/auth/logout", data);
  return response.data;
};