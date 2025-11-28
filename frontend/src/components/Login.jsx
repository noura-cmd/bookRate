import React, { useState, useEffect } from "react";
import API from "../axios";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [exit, setExit] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await API.post("/login", { email, password });
      if (res.data.status === "ok") {
        localStorage.setItem("token", res.data.token);
        alert("Logged in successfully!");
        setError("");

        
        navigate("/add-book");

      } else {
        setError(res.data.message || "Wrong password or email");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }
  };

  const handleMain = () => {
    setExit(true);
  };

  useEffect(() => {
    if (exit) {
      const t = setTimeout(() => {
        navigate("/");
      }, 400); 
      return () => clearTimeout(t);
    }
  }, [exit, navigate]);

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
      animate={exit ? "exit" : "visible"}
    >
      <img
        src="bg2-book.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-5 pointer-events-none select-none"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`relative bg-white/10 backdrop-blur-lg border border-white/20 shadow-xl rounded-2xl p-8 w-full max-w-xs text-center ${error ? "border-red-500/60" : ""}`}
      >
        <h2 className="text-yellow-50 text-2xl mb-6 font-semibold">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-yellow-50">Enter</span> your Email and Password
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition"
        />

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
          onClick={handleLogin}
          className="w-full bg-yellow-50 text-green-900 font-semibold py-2 rounded-lg hover:bg-yellow-200 transition mb-3"
        >
          Login
        </motion.button>

        <motion.button
          onClick={() => alert("Google Login clicked!")}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="w-full bg-white/80 text-gray-900 py-2 rounded-lg font-medium shadow-md hover:bg-white transition flex items-center justify-center gap-2"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5" alt="google" />
          Continue with Google
        </motion.button>
      </motion.div>

      <motion.footer
        onClick={handleMain}
        whileHover={{ scale: 1.03 }}
        className="mt-4 cursor-pointer text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-50"
      >
        Back to main
      </motion.footer>
    </motion.div>
  );
};

export default Login;
