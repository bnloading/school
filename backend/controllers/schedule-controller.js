const Schedule = require("../models/scheduleSchema.js");

const createSchedule = async (req, res) => {
  try {
    const schedule = new Schedule({
      ...req.body,
      school: req.body.adminID || req.body.school,
      sclass: req.body.classID || req.body.sclass,
      teacher: req.body.teacherID || req.body.teacher,
      subject: req.body.subjectID || req.body.subject,
    });
    const result = await schedule.save();
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const getSchedulesByClass = async (req, res) => {
  try {
    const schedules = await Schedule.find({ sclass: req.params.id });
    if (schedules.length > 0) {
      res.send(schedules);
    } else {
      res.send({ message: "No schedules found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const getSchedulesBySchool = async (req, res) => {
  try {
    const schedules = await Schedule.find({ school: req.params.id });
    if (schedules.length > 0) {
      res.send(schedules);
    } else {
      res.send({ message: "No schedules found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const getSchedulesByTeacher = async (req, res) => {
  try {
    const schedules = await Schedule.find({ teacher: req.params.id });
    if (schedules.length > 0) {
      res.send(schedules);
    } else {
      res.send({ message: "No schedules found" });
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

const updateSchedule = async (req, res) => {
  try {
    const result = await Schedule.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const deleteSchedule = async (req, res) => {
  try {
    const result = await Schedule.findByIdAndDelete(req.params.id);
    res.send(result);
  } catch (err) {
    res.status(500).json(err);
  }
};

const deleteSchedulesByClass = async (req, res) => {
  try {
    const result = await Schedule.deleteMany({ sclass: req.params.id });
    if (result.deletedCount === 0) {
      res.send({ message: "No schedules found to delete" });
    } else {
      res.send(result);
    }
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  createSchedule,
  getSchedulesByClass,
  getSchedulesBySchool,
  getSchedulesByTeacher,
  updateSchedule,
  deleteSchedule,
  deleteSchedulesByClass,
};
