import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const [scrolled, setScrolled] = useState(false);
  const isAuthenticated = !!token;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full top-0 z-[1000] transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white/90 backdrop-blur-sm shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center"
          >
            <h1
              onClick={() => navigate("/")}
              className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent cursor-pointer flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span className="text-3xl">🎓</span> 
              Smart Assignment
            </h1>
          </motion.div>

          <div className="flex items-center gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-6"
            >
              {isAuthenticated ? (
                <>
                  {role === "teacher" && (
                    <button
                      onClick={() => navigate("/teacher")}
                      className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                        location.pathname === "/teacher"
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:text-primary-600'
                      }`}
                    >
                      Dashboard
                    </button>
                  )}
                  {role === "student" && (
                    <button
                      onClick={() => navigate("/student")}
                      className={`px-3 py-2 rounded-lg font-medium transition-all duration-200 ${
                        location.pathname === "/student"
                          ? 'text-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:text-primary-600'
                      }`}
                    >
                      Dashboard
                    </button>
                  )}
                  <div className="inline-flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50">
                      <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                      <span className="text-sm font-medium text-primary-700 capitalize whitespace-nowrap">
                        {role || 'User'}
                      </span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleLogout}
                      className="px-4 py-1.5 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-200"
                    >
                      Logout
                    </motion.button>
                  </div>
                </>
              ) : location.pathname !== "/register" && location.pathname !== "/login" ? (
                <>
                  <motion.button
                    onClick={() => navigate("/register")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-lg font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Register
                  </motion.button>
                  <motion.button
                    onClick={() => navigate("/login")}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-white text-gray-800 border border-gray-200 rounded-lg font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    Sign In
                  </motion.button>
                </>
              ) : null}
            </motion.div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
