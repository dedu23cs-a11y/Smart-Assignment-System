import Navbar from "../components/Navbar";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function StudentDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [selectedFile, setSelectedFile] = useState({});
  const token = localStorage.getItem("token");

  const fetchAssignments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/assignments", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAssignments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileChange = (id, file) => {
    setSelectedFile({ ...selectedFile, [id]: file });
  };

  const handleSubmit = async (id) => {
    if (!selectedFile[id]) return alert("Please select a file first!");

    const formData = new FormData();
    formData.append("file", selectedFile[id]);

    try {
      await axios.post(
        `http://localhost:5000/api/assignments/${id}/submit`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      alert("✅ Assignment uploaded successfully!");
      setSelectedFile({ ...selectedFile, [id]: null });
      fetchAssignments();
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed!");
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-20 pb-12">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent mb-4">
            Student Dashboard
          </h2>
          <p className="text-gray-600 text-lg">
            View assignments, upload submissions, and track your feedback
          </p>
        </motion.header>

        {/* Assignments */}
        <div className="max-w-6xl mx-auto">
          {assignments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl max-w-md mx-auto">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Assignments Yet</h3>
                <p className="text-gray-600">Check back later for new assignments!</p>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {assignments.map((a, index) => (
                <motion.div
                  key={a._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-t-2xl"></div>
                  
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{a.title}</h3>
                    <p className="text-gray-600 mb-3">{a.description}</p>
                    <div className="flex items-center gap-2 text-sm text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full w-fit">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="font-medium">
                        Due: {new Date(a.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  {/* File Upload */}
                  <div className="space-y-4">
                    <div className="relative">
                      <input
                        type="file"
                        onChange={(e) => handleFileChange(a._id, e.target.files[0])}
                        className="block w-full text-sm text-gray-700 
                          file:mr-4 file:py-2.5 file:px-4 
                          file:rounded-full file:border-0 
                          file:text-sm file:font-medium
                          file:bg-primary-50 file:text-primary-700 
                          hover:file:bg-primary-100
                          cursor-pointer"
                      />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleSubmit(a._id)}
                      className="w-full py-3 bg-gradient-to-r from-primary-600 to-secondary-600 
                        text-white rounded-xl font-medium shadow-lg 
                        hover:shadow-primary-500/50 transform hover:-translate-y-0.5 
                        transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                      </svg>
                      Upload Submission
                    </motion.button>
                  </div>

                  {/* Submission Details */}
                  {a.submissions && a.submissions.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">Grade:</span>
                          <span className="px-3 py-1 bg-secondary-50 text-secondary-700 rounded-full font-medium">
                            {a.submissions[0].marks ?? "Pending"}
                          </span>
                        </div>
                        <div className="bg-gray-50 rounded-xl p-4">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">Feedback:</h4>
                          <p className="text-sm text-gray-600">
                            {a.submissions[0].feedback || "No feedback provided yet"}
                          </p>
                        </div>
                        {a.submissions[0].file && (
                          <a
                            href={`http://localhost:5000/${a.submissions[0].file}`}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                            </svg>
                            View Submitted File
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
