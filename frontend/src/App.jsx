import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import './index.css';

import Register from "./components/Register.jsx";
import Login from "./components/Login.jsx";
import AddBook from "./components/AddBook.jsx";
import { Home } from "./components/Home.jsx";

function App() {
  const location = useLocation();

  return (
    <div className="p-4">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/add-book" element={<AddBook />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
