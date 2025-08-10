import axiosInstance from "./axiosInstance";

export const getAllSessions = async ()=> {
  const res = await axiosInstance.get("/classroom/get-sessions");
  return res.data?.data; 
};

export const createSession = async (classRoomId:string) => {
  await axiosInstance.post(`/classroom/${classRoomId}/session/start`);
};
