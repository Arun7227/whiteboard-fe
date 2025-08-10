import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {loginApi} from "../api/authApi";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth?.loading && auth?.token) {
      navigate("/", { replace: true }); 
    }
  }, [auth?.loading, auth?.token, navigate]);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  try {
    const { tokens, user } = await loginApi(email, password);

    if (!tokens || !user) {
      throw new Error("Missing token or user");
    }

    auth?.login(tokens, user);
    navigate("/");
  } catch (err) {
    console.error("Login failed:", err);
    setError("Invalid credentials");
  }
};

  if (auth?.loading) return <div>Loading...</div>

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">Login to Your School Portal</h2>
        <form onSubmit={handleSubmit} className="space-y-8">
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded-md hover:bg-blue-800 transition duration-200"
          >
            Login
          </button>
        </form>
        {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
      </div>
    </div>
  );
};

export default React.memo(Login);
