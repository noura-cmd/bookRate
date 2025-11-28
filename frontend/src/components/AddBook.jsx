import React, { useState, useEffect, useRef } from "react";
import API from "../axios";
import { motion } from "framer-motion";
import { FiArrowDown, FiArrowUp } from "react-icons/fi"; 

const BookManager = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState("");
  const [image, setImage] = useState(null);
  const [books, setBooks] = useState([]);

  const booksSectionRef = useRef(null); 
  const addBookRef = useRef(null);      
  const imageInputRef = useRef(null); 

          // "https://api.imgbb.com/1/upload?key=0c055e6c96686d86905feb759da9d401",

  async function uploadToImgBB(file) {
    const formData = new FormData();
    formData.append("image", file);
    try {
      const IMGBB_KEY = import.meta.env.VITE_IMGBB_KEY;
      const res = await fetch( `https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`,
        { method: "POST", body: formData }
      );
      console.log(import.meta.env.VITE_IMGBB_KEY);

      const data = await res.json();
      return data.data.url;
    } catch (err) {
      console.error("ImgBB upload failed:", err);
      throw new Error("Failed to upload image");
    }
  }

  const fetchBooks = async () => {
    try {
      const res = await API.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const scrollToBooks = () => {
    booksSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    addBookRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAddBook = async () => {
    try {
      if (!title || !author || rating === "") {
        alert("Please fill all required fields!");
        return;
      }

      const numericRating = Number(rating);
      if (isNaN(numericRating) || numericRating < 0 || numericRating > 10) {
        alert("Rating must be a number between 0 and 10");
        return;
      }

      let imageURL = "";
      if (image) {
        try {
          imageURL = await uploadToImgBB(image);
        } catch (err) {
          console.error(err);
          alert("Failed to upload image, book added without it.");
        }
      }

      const token = localStorage.getItem("token");
      if (!token) {
        alert("You must be logged in to add a book");
        return;
      }

      const bookData = { title, author, rating: numericRating, image: imageURL };
      await API.post("/books", bookData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      await fetchBooks();


      setTitle("");
      setAuthor("");
      setRating("");
      setImage(null);
      if (imageInputRef.current) {
        imageInputRef.current.value = ""; 
      }

      alert("Book added successfully!");
      scrollToBooks();
    } catch (err) {
      console.error(err);
      alert(
        "Failed to add book. " +
          (err.response ? JSON.stringify(err.response.data) : err.message)
      );
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this book?");
    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");
      await API.delete(`/books/${id}`, { headers: { Authorization: `Bearer ${token}` } });

      setBooks((prev) => prev.filter((b) => b._id !== id));
      alert("Book deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete book");
    }
  };

  return (
    <div className="min-h-screen bg-[#052e16] p-6 flex flex-col items-center relative">
      {/* أسهم التنقل responsive */}
      <div className="fixed top-6 right-6 flex flex-col gap-3 z-50">
        <button
          onClick={scrollToBooks}
          className="bg-yellow-50 text-green-900 p-2 md:p-3 rounded-full shadow-lg hover:bg-yellow-200 transition"
          title="Go to Books"
        >
          <FiArrowDown className="w-5 h-5 md:w-6 md:h-6" />
        </button>
        <button
          onClick={scrollToTop}
          className="bg-yellow-50 text-green-900 p-2 md:p-3 rounded-full shadow-lg hover:bg-yellow-200 transition"
          title="Go to Add Book"
        >
          <FiArrowUp className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>

      {/* add a book section */}
      <motion.div
        ref={addBookRef}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 mb-8 shadow-xl"
      >
        <h2 className="text-2xl font-semibold text-yellow-50 mb-4">Add a New Book</h2>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition"
        />
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition"
        />
        <input
          type="number"
          placeholder="Rating (0-10)"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          min={0}
          max={10}
          className="w-full mb-3 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-yellow-200 transition"
        />
        <input
          type="file"
          ref={imageInputRef}  
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full mb-4 text-white cursor-pointer hover:text-gray-200 transition"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddBook}
          className="w-full bg-yellow-50 text-green-900 font-semibold py-2 rounded-lg hover:bg-yellow-200 transition"
        >
          Add Book
        </motion.button>
      </motion.div>

      {/* Display Books Section */}
      <motion.div
        ref={booksSectionRef}
        className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {books.map((book) => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            key={book._id || book.title}
            className="border rounded p-4 shadow-xl bg-white/10 text-white"
          >
            {book.image && (
              <img
                src={book.image}
                alt={book.title}
                className="mb-2 w-full h-48 object-contain rounded"
              />
            )}
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p className="text-gray-200">{book.author}</p>
            <p>
              Rating: {book.rating !== undefined && book.rating !== null && book.rating !== "" 
                       ? `${book.rating}/10` 
                       : "N/A"}
            </p>
            <button
              onClick={() => handleDelete(book._id)}
              className="mt-2 flex items-center bg-red-950 text-white px-4 py-1 rounded-2xl hover:scale-105 hover:shadow-2xl transition"
            >
              Delete
            </button>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default BookManager;
