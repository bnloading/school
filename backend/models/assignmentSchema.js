const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "student" },
    content: { type: String },
    fileUrl: { type: String },
    submittedAt: { type: Date, default: Date.now },
    grade: { type: Number },
    feedback: { type: String },
    status: { type: String, default: "submitted" },
  },
  { _id: true },
);

const assignmentSchema = new mongoose.Schema(
  {
    school: { type: mongoose.Schema.Types.ObjectId, ref: "admin" },
    sclass: { type: mongoose.Schema.Types.ObjectId, ref: "sclass" },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "teacher" },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "subject" },
    title: { type: String, required: true },
    description: { type: String },
    dueDate: { type: Date },
    totalMarks: { type: Number },
    attachments: [{ type: String }],
    submissions: [submissionSchema],
  },
  { timestamps: true },
);

module.exports = mongoose.model("assignment", assignmentSchema);
