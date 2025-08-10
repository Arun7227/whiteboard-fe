import axiosInstance from "./axiosInstance";
import type { StudentResponse } from "./types";
 interface createStudentsPayload{
  name: string;
  email: string;
  section:string,
  classRoomId:string
 }
export const getAllStudents = async (): Promise<StudentResponse[]> => {
  const res = await axiosInstance.get("/users/get-students");
  debugger;
  return res.data?.data; 
};

export const createStudent = async (data:createStudentsPayload) => {
  await axiosInstance.post("/users/create-student",data);
};
