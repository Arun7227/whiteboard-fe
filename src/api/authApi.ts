import axiosInstance from "./axiosInstance";
import type { LoginResponse } from "./types";

export const loginApi = async (email: string, password: string):Promise<LoginResponse> => {
  const response = await axiosInstance.post("/auth/login", { email, password });
  return response.data?.data; 
};
