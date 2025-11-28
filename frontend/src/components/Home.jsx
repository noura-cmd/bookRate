import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Home() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      y: -40,
      transition: { duration: 0.5, ease: "easeIn" }
    },
  };

  const textVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: i * 0.18
      }
    })
  };

  const imageVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      y: [0, -10, 0],
      transition: {
        x: { duration: 0.7, ease: "easeOut", delay: i * 0.2 },
        y: { duration: 4, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }
      }
    }),
  };

  return (
    <motion.div
      className="relative h-screen w-full bg-[#052e16] flex flex-col items-center justify-center px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >

      <motion.img
        src="bg2-book.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.10 }}
        transition={{ duration: 0.8 }}
      />

      <motion.h1
        custom={0}
        variants={textVariants}
        initial="hidden"
        animate="visible"
        className="text-amber-50 text-center mb-6 text-3xl relative z-10"
      >
        Discover the Stories That Move You
      </motion.h1>

      <motion.h2
        custom={1}
        variants={textVariants}
        initial="hidden"
        animate="visible"
        className="text-amber-50 text-center mb-6 relative z-10"
      >
        Rate, review, and share your favorite books with a community of passionate readers.
      </motion.h2>

      <div className="flex gap-6 items-end relative z-10">
        <motion.img
          custom={0}
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.06, filter: 'brightness(0.75)' }}
          className="w-56 h-80 rounded-xl shadow-2xl object-cover"
          src="green-girl-book.jpg"
        />

        <motion.img
          custom={1}
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.06, filter: 'brightness(0.75)' }}
          className="w-56 h-88 rounded-xl shadow-2xl object-cover -mb-6"
          src="black-cover-book.jpg"
        />

        <motion.img
          custom={2}
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.06, filter: 'brightness(0.75)' }}
          className="hidden md:flex w-56 h-80 rounded-xl shadow-2xl object-cover"
          src="orange-book.jpg"
        />
      </div>

      <motion.button
        onClick={() => navigate("/register")}
        className="flex bg-yellow-50 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-200 transition mt-6 relative z-10"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Register
      </motion.button>

      <footer onClick={() => navigate("/login")} className="relative z-10">
        <span className="hover:text-shadow-2xs cursor-pointer mt-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-50">
          sign in
        </span>
      </footer>
    </motion.div>
  );
}

export default Home;
