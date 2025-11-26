import express from "express";
import {
  createAssignment,
  getAssignments,
  submitAssignment,
  gradeAssignment,
} from "../controllers/assignmentController.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Create new assignment (Teacher)
router.post("/", protect, createAssignment);

// Get all assignments
router.get("/", protect, getAssignments);

// Student submission route (✅ with file upload)
router.post("/:id/submit", protect, upload.single("file"), submitAssignment);

// Teacher grading route
router.post("/:id/grade/:studentId", protect, gradeAssignment);

export default router;
