import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex flex-col justify-center items-center text-center relative overflow-hidden">
      <div className="relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-800">
            Smart Assignment System
          </h1>
          <p className="text-gray-600 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed">
            A modern platform for managing assignments, submissions, and feedback between teachers and students.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            onClick={() => navigate("/register")}
            className="w-48 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-lg font-medium shadow-md hover:shadow-lg transition-all duration-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Register
          </motion.button>
          <motion.button
            onClick={() => navigate("/login")}
            className="w-48 px-8 py-4 bg-white text-gray-800 rounded-lg text-lg font-medium shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Sign In
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
            <div className="text-3xl mb-4">👨‍🏫</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">For Teachers</h3>
            <p className="text-gray-600">Create assignments, grade submissions, and provide detailed feedback</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
            <div className="text-3xl mb-4">👨‍🎓</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">For Students</h3>
            <p className="text-gray-600">Submit assignments, track deadlines, and receive instant feedback</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Track Progress</h3>
            <p className="text-gray-600">Monitor performance and improvement over time</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Home;
