import React, { useState } from "react";
import API from "../axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const res = await API.post("/register", { email, password });
      if (res.data.status === "ok") {
        localStorage.setItem("token", res.data.token);
        alert("Registered successfully!");
        navigate("/add-book")
      } else {
        setError(res.data.message || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    exit: { opacity: 0, y: 12, transition: { duration: 0.35, ease: "easeIn" } },
  };

  return (
    <motion.div
      className="flex-col relative w-full h-screen bg-[#052e16] flex items-center justify-center px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <img
        src="bg2-book.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-5 pointer-events-none select-none"
      />

      {/* التسجيل */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`relative bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-2xl p-8 w-full max-w-xs text-center ${error ? "border-red-500/60" : ""}`}
      >
        <h2 className="text-yellow-50 text-2xl mb-6 font-semibold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-yellow-50">Register</span> your Account
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition"
        />


        {error && (
          <motion.div
            className="text-red-200 bg-red-500/20 w-full py-2 rounded-lg text-center text-sm mb-3"
            initial={{ x: -8 }}
            animate={{ x: [ -8, 8, -8, 8, 0 ] }}
            transition={{ duration: 0.45 }}
          >
            {error}
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleRegister}
          className="w-full bg-yellow-50 text-green-900 font-semibold py-2 rounded-lg hover:bg-yellow-200 transition"
        >
          Register
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default Register;
