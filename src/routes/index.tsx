import { Route, Routes } from "react-router-dom";
import React, { Suspense, lazy } from "react";
import TeacherRoutes from "./ProtectedRoutes/TeacherRoutes";
import SessionBoard from "../pages/WhiteBoard";
const Login = lazy(() => import("../pages/Login"));
const Home = lazy(() => import("../pages/Home"));
const NotFound = lazy(() => import("../pages/NotFound"));

const MyRoutes = () => {
  return (
    <Suspense fallback={<div className="text-center mt-20">Loading...</div>}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} /> 
        <Route path="/:sessionCode/whiteboard" element={<SessionBoard />} /> 
        {TeacherRoutes()}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default React.memo(MyRoutes)