import Assignment from "../models/Assignment.js";

// 🧑‍🏫 Teacher creates an assignment
export const createAssignment = async (req, res) => {
  try {
    if (req.user.role !== "teacher")
      return res
        .status(403)
        .json({ message: "Only teachers can create assignments" });

    const { title, description, deadline } = req.body;

    const newAssignment = await Assignment.create({
      title,
      description,
      deadline,
      teacher: req.user.id,
    });

    res.status(201).json(newAssignment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🧑‍🎓 Student submits an assignment (with optional file)
export const submitAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment)
      return res.status(404).json({ message: "Assignment not found" });

    const submission = {
      student: req.user._id,
      file: req.file ? req.file.path : null, // save file path if uploaded
    };

    assignment.submissions.push(submission);
    await assignment.save();

    res
      .status(200)
      .json({ message: "Submission uploaded successfully", submission });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🧑‍🏫 Teacher gives marks and feedback
export const gradeAssignment = async (req, res) => {
  try {
    if (req.user.role !== "teacher")
      return res
        .status(403)
        .json({ message: "Only teachers can grade" });

    const { id, studentId } = req.params; // ✅ fixed param name
    const { marks, feedback } = req.body;

    const assignment = await Assignment.findById(id);
    if (!assignment)
      return res.status(404).json({ message: "Assignment not found" });

    const submission = assignment.submissions.find(
      (sub) => sub.student.toString() === studentId
    );
    if (!submission)
      return res
        .status(404)
        .json({ message: "Submission not found for student" });

    submission.marks = marks;
    submission.feedback = feedback;

    await assignment.save();
    res.status(200).json({ message: "Feedback saved successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🧑‍🎓 Student views all assignments + feedback
export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().populate("teacher", "name");
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
