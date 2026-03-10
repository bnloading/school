const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    school: { type: mongoose.Schema.Types.ObjectId, ref: "admin" },
    sclass: { type: mongoose.Schema.Types.ObjectId, ref: "sclass" },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: "teacher" },
    subject: { type: mongoose.Schema.Types.ObjectId, ref: "subject" },
    day: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    room: { type: String },
    mode: { type: String, default: "Offline" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("schedule", scheduleSchema);
