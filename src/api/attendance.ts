import axiosInstance from "./axiosInstance";
export const getSessionAttendance = async (sessionId:string) => {
  const res=await axiosInstance.get(`/attendance/${sessionId}`);
  return res.data?.data
};
