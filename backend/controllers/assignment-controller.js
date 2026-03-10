const Assignment = require("../models/assignmentSchema.js");

const createAssignment = async (req, res) => {
  try {
    const assignment = new Assignment({
      ...req.body,
      school: req.body.adminID || req.body.school,
      sclass: req.body.classID || req.body.sclass,
      teacher: req.body.teacherID || req.body.teacher,
      subject: req.body.subjectID || req.body.subject,
    });
    const result = await assignment.save();
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getAssignmentsByTeacher = async (req, res) => {
  try {
    const assignments = await Assignment.find({ teacher: req.params.id });
    if (assignments.length > 0) {
      res.send(assignments);
    } else {
      res.send({ message: "No assignments found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const getAssignmentsByClass = async (req, res) => {
  try {
    const assignments = await Assignment.find({ sclass: req.params.id });
    if (assignments.length > 0) {
      res.send(assignments);
    } else {
      res.send({ message: "No assignments found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const getAssignmentDetail = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (assignment) {
      res.send(assignment);
    } else {
      res.send({ message: "Assignment not found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const updateAssignment = async (req, res) => {
  try {
    const result = await Assignment.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const deleteAssignment = async (req, res) => {
  try {
    const result = await Assignment.findByIdAndDelete(req.params.id);
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const submitAssignment = async (req, res) => {
  try {
    const { assignmentId, studentId, content, fileUrl } = req.body;
    const assignment = await Assignment.findById(assignmentId);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const existingIndex = assignment.submissions.findIndex(
      (submission) => submission.student?.toString() === studentId,
    );

    const submissionData = {
      student: studentId,
      content,
      fileUrl,
      submittedAt: new Date(),
      status: "submitted",
    };

    if (existingIndex >= 0) {
      assignment.submissions[existingIndex] = {
        ...assignment.submissions[existingIndex].toObject(),
        ...submissionData,
      };
    } else {
      assignment.submissions.push(submissionData);
    }

    const result = await assignment.save();
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getSubmissionsByAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }
    res.send(assignment.submissions || []);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getStudentSubmission = async (req, res) => {
  try {
    const { assignmentId, studentId } = req.params;
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }
    const submission = assignment.submissions.find(
      (item) => item.student?.toString() === studentId,
    );
    if (submission) {
      res.send(submission);
    } else {
      res.send({ message: "Submission not found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const gradeSubmission = async (req, res) => {
  try {
    const { assignmentId, studentId, grade, feedback } = req.body;
    const assignment = await Assignment.findById(assignmentId || req.params.id);

    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    const submission = assignment.submissions.find(
      (item) => item.student?.toString() === studentId,
    );

    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    submission.grade = grade;
    submission.feedback = feedback;
    submission.status = "graded";

    const result = await assignment.save();
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  createAssignment,
  getAssignmentsByTeacher,
  getAssignmentsByClass,
  getAssignmentDetail,
  updateAssignment,
  deleteAssignment,
  submitAssignment,
  getSubmissionsByAssignment,
  getStudentSubmission,
  gradeSubmission,
};
