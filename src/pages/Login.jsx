import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "testuser" && password === "Test123") {
      localStorage.setItem("auth", "true");
      navigate("/list");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="backdrop-blur-xl bg-white/10 p-10 rounded-2xl shadow-2xl w-96 text-white border border-white/20"
      >
        <h2 className="text-3xl font-bold mb-6 text-center">
          Employee Portal
        </h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 mb-4 bg-white/20 rounded-lg outline-none"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-6 bg-white/20 rounded-lg outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg hover:scale-105 transition-transform"
        >
          Login
        </button>
      </motion.div>
    </div>
  );
}

export default Login;