import api from "./axios";

export const registerUser = async (userData) => {
  const response = await api.post(
    "/accounts/register/",
    userData
  );

  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post(
    "/accounts/login/",
    credentials
  );

  return response.data;
};

export const getProfile = async (accessToken) => {
  const response = await api.get(
    "/accounts/profile/",
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  return response.data;
};

export const refreshAccessToken = async (
  refreshToken
) => {
  const response = await api.post(
    "/accounts/refresh/",
    {
      refresh: refreshToken,
    }
  );

  return response.data;
};