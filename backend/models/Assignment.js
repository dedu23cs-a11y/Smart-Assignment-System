import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  deadline: Date,
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  submissions: [
    {
      student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      fileUrl: String,
      marks: Number,
      feedback: String,
    },
  ],
});

export default mongoose.model("Assignment", assignmentSchema);
