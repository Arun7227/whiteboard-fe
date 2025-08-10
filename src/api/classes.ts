import axiosInstance from "./axiosInstance";
export interface createClassData{
    name:string,
    subject:string,
    description:string
}

export const getAllClasses = async () => {
    debugger;
  const response = await axiosInstance.get("/classroom/get-all");
  
  return response.data?.data; 
};
export const createClass=async(data:createClassData)=>{
    debugger;
    await axiosInstance.post('/classroom/create',data)
}