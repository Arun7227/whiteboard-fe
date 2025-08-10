import { Route } from "react-router-dom"
import { ProtectedRoute } from "../../component/ProtectedRoute"
import { Role } from "../../types"
import { lazy } from "react";
import ViewAttendance from "../../pages/teacher/ViewAttendance";
const Classes = lazy(() => import("../../pages/teacher/Classes"));
const Students = lazy(() => import("../../pages/teacher/Students"));
const Sessions = lazy(() => import("../../pages/teacher/Sessions"));

const TeacherRoutes = () => (
  <>
    <Route element={<ProtectedRoute role={Role.Teacher} />}>
      <Route path="/teacher/classes" element={<Classes />} />
      <Route path="/teacher/students" element={<Students />} />
      <Route path="/teacher/sessions" element={<Sessions />} />
      <Route path="/:sessionCode/viewattendance" element={<ViewAttendance />} />
    </Route>
  </>
);


export default TeacherRoutes