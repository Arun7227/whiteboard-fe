import type { Role } from "../types";

export interface Tokens{
  authToken:string,
  refreshToken:string
}


export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string; 
  updatedAt: string; 
}


