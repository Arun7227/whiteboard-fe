import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { Role } from "../types";

const Navbar: React.FC = () => {
    const auth=useContext(AuthContext)
    const navigate=useNavigate()
    const handleLogout=(e:any)=>{
        e.preventDefault()
      auth?.logout()
            navigate("/login");
    }
  return (
    <nav className="bg-slate-800 text-white p-4 flex justify-between items-center fixed top-0 left-0 right-0">
      <div className="text-lg font-bold">MyApp</div>
      <div className="flex w-[80%] justify-end space-x-15">
      <Link className="" to={'/'}>
                Home
        </Link>
     {auth?.user?.role==Role.Teacher && <TeacherLinks/>}
      </div>
      <div>
      <button onClick={handleLogout} className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 transition">Logout</button>
      </div>
    </nav>
  );
};
const TeacherLinks=()=>{
    return(
        <>
        <Link to={'/teacher/classes'}>
         Classes
        </Link>
        <Link to={'/teacher/students'}>
         Students
        </Link>
        <Link to={'/teacher/sessions'}>
         Sessions
        </Link>
        </>
    )
}

export default Navbar;
