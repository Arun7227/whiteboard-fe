import type { Tokens, User } from "../context/types";

export interface LoginResponse{
    tokens:Tokens,
    user:User
}


export interface ClassResponse {
  _id: string;
  teacherId: string;
  name: string;
  subject: string;
  description: string;
  createdAt: string;
  updatedAt: string; 
}

export interface StudentResponse {
  _id: string;
  class: string;
  user: User;
  section: string;
   createdBy: string;
  createdAt: string;
  updatedAt: string;

}

export interface SessionResponse {
  _id: string;
  code: string;
  startTime: string | null;
  endTime: string | null;
  isArchived: boolean;
  canvasState: any;
  classroomId?: {
    _id: string;
    name: string;
  };
}

