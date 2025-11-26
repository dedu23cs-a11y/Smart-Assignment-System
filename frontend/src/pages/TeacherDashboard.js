import Navbar from "../components/Navbar";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function TeacherDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    deadline: "",
  });
  const [feedbacks, setFeedbacks] = useState({});
  const [marks, setMarks] = useState({});

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/assignments", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Assignment created!");
      setForm({ title: "", description: "", deadline: "" });
      fetchAssignments();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating assignment");
    }
  };

  const handleGrade = async (assignmentId, studentId) => {
    try {
      await axios.post(
        `http://localhost:5000/api/assignments/${assignmentId}/grade/${studentId}`,
        {
          marks: marks[studentId],
          feedback: feedbacks[studentId],
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Feedback saved ✅");
      fetchAssignments();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving feedback");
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
            Teacher Dashboard
          </h2>
          <p className="text-gray-600 text-lg">
            Manage assignments and review student submissions
          </p>
        </motion.header>

        {/* Create Assignment Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-8 max-w-2xl mx-auto mb-12"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-t-2xl"></div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Create New Assignment
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                name="title"
                placeholder="Enter assignment title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                placeholder="Enter assignment description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Deadline</label>
              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-primary-600 to-secondary-600 text-white rounded-xl font-medium shadow-lg hover:shadow-primary-500/50 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Create Assignment
            </motion.button>
          </form>
        </motion.div>

        {/* Assignments List */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-8">
            All Assignments
          </h3>

          {assignments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-xl max-w-md mx-auto">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Assignments Created</h3>
                <p className="text-gray-600">Create your first assignment using the form above!</p>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-8">
              {assignments.map((a, index) => (
                <motion.div
                  key={a._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-6 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300"
                >
                  <div className="mb-6">
                    <h4 className="text-2xl font-bold text-gray-800 mb-3">
                      {a.title}
                    </h4>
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

                  {a.submissions?.length > 0 ? (
                    <div className="space-y-6">
                      <h5 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                        <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Submissions ({a.submissions.length})
                      </h5>
                      
                      <div className="grid gap-6">
                        {a.submissions.map((s) => (
                          <motion.div
                            key={s._id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-gray-50/80 backdrop-blur-sm rounded-xl p-6 border border-gray-200"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h6 className="font-medium text-gray-700 mb-4 flex items-center gap-2">
                                  <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                  </svg>
                                  Student ID: {s.student}
                                </h6>

                                {s.file && (
                                  <a
                                    href={`http://localhost:5000/${s.file}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-4"
                                  >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                                    </svg>
                                    View Submission
                                  </a>
                                )}

                                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-gray-200">
                                  <p className="text-sm text-gray-700">
                                    <strong>Current Grade:</strong>{" "}
                                    {s.marks !== undefined ? (
                                      <span className="text-primary-600 font-medium">{s.marks}/100</span>
                                    ) : (
                                      <span className="text-gray-500">Not graded yet</span>
                                    )}
                                  </p>
                                  <p className="text-sm text-gray-700 mt-2">
                                    <strong>Current Feedback:</strong>{" "}
                                    <span className="text-gray-600">{s.feedback || "No feedback provided"}</span>
                                  </p>
                                </div>
                              </div>

                              <div className="space-y-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
                                  <input
                                    type="number"
                                    placeholder="Enter marks (out of 100)"
                                    value={marks[s.student] || ""}
                                    onChange={(e) =>
                                      setMarks({
                                        ...marks,
                                        [s.student]: e.target.value,
                                      })
                                    }
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                                  />
                                </div>

                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">Feedback</label>
                                  <textarea
                                    placeholder="Enter detailed feedback"
                                    value={feedbacks[s.student] || ""}
                                    onChange={(e) =>
                                      setFeedbacks({
                                        ...feedbacks,
                                        [s.student]: e.target.value,
                                      })
                                    }
                                    rows="4"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent bg-white/50 backdrop-blur-sm transition-all duration-200"
                                  ></textarea>
                                </div>

                                <motion.button
                                  whileHover={{ scale: 1.01 }}
                                  whileTap={{ scale: 0.99 }}
                                  onClick={() => handleGrade(a._id, s.student)}
                                  className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium shadow-lg hover:shadow-green-500/50 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                  </svg>
                                  Save Feedback
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500 text-sm">No submissions yet</p>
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

export default TeacherDashboard;
