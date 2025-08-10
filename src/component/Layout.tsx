import React, { useContext, useEffect, type ReactNode } from "react";
import Navbar from "./Navbar";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
      const auth = useContext(AuthContext);
      debugger
      const navigate=useNavigate()
  useEffect(() => {
    if (!auth?.loading && !auth?.token) {
      navigate("/login");
    }
  }, [auth?.loading, auth?.token, navigate]);

  if (auth?.loading) {
    return <div className="text-center mt-20">Loading...</div>; // or a spinner
  }
  return (
    <div className="min-h-screen flex flex-col p-4 md:p-4 bg-sky-50 text-sky-900">
        {auth?.token &&  <Navbar/>}
       
      <main className="flex-1 pt-14 h-full">{children}</main>
    </div>
  );
};

export default Layout;
