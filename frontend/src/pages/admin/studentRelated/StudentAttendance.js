import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getUserDetails } from "../../../redux/userRelated/userHandle";
import { getSubjectList } from "../../../redux/sclassRelated/sclassHandle";
import { updateStudentFields } from "../../../redux/studentRelated/studentHandle";

import {
  Box,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Stack,
  TextField,
  CircularProgress,
  FormControl,
  Paper,
  Alert,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { PurpleButton } from "../../../components/buttonStyles";
import Popup from "../../../components/Popup";

const StudentAttendance = ({ situation }) => {
  const dispatch = useDispatch();
  const { currentUser, userDetails, loading } = useSelector(
    (state) => state.user,
  );
  const { subjectsList } = useSelector((state) => state.sclass);
  const { response, error, statestatus } = useSelector(
    (state) => state.student,
  );
  const params = useParams();

  const [studentID, setStudentID] = useState("");
  const [subjectName, setSubjectName] = useState("");
  const [chosenSubName, setChosenSubName] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (situation === "Student") {
      setStudentID(params.id);
      const stdID = params.id;
      dispatch(getUserDetails(stdID, "Student"));
    } else if (situation === "Subject") {
      const { studentID, subjectID } = params;
      setStudentID(studentID);
      dispatch(getUserDetails(studentID, "Student"));
      setChosenSubName(subjectID);
    }
  }, [situation]);

  useEffect(() => {
    if (userDetails && userDetails.sclassName && situation === "Student") {
      dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
    }
  }, [dispatch, userDetails]);

  const changeHandler = (event) => {
    const selectedSubject = subjectsList.find(
      (subject) => subject.subName === event.target.value,
    );
    setSubjectName(selectedSubject.subName);
    setChosenSubName(selectedSubject._id);
  };

  const fields = { subName: chosenSubName, status, date };

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    setSuccess(false);
    dispatch(updateStudentFields(studentID, fields, "StudentAttendance"));
  };

  useEffect(() => {
    if (response) {
      setLoader(false);
      setSuccess(true);
      setShowPopup(true);
      setMessage(response);
    } else if (error) {
      setLoader(false);
      setSuccess(false);
      setShowPopup(true);
      setMessage("error");
    } else if (statestatus === "added") {
      setLoader(false);
      setSuccess(true);
      setShowPopup(true);
      setMessage("Done Successfully");
    }
  }, [response, statestatus, error]);

  return (
    <>
      {loading ? (
        <>
          <div>Күте тұрыңыз</div>
        </>
      ) : (
        <>
          <Box
            sx={{
              flex: "1 1 auto",
              alignItems: "center",
              display: "flex",
              justifyContent: "center",
              p: 3,
            }}
          >
            <Paper
              elevation={3}
              sx={{
                maxWidth: 700,
                width: "100%",
                p: 4,
                borderRadius: 3,
              }}
            >
              <Typography variant="h5" fontWeight={700} mb={3} color="primary">
                ✅ Сабаққа қатысу
              </Typography>

              {success && (
                <Alert
                  icon={<CheckCircleIcon fontSize="large" />}
                  severity="success"
                  sx={{ mb: 3, fontSize: "1.1rem", fontWeight: 600 }}
                >
                  ✅ Қатысу белгіленді!
                </Alert>
              )}

              <Box sx={{ mb: 3, p: 2, bgcolor: "grey.50", borderRadius: 2 }}>
                <Typography variant="body1" gutterBottom>
                  <strong>👤 Студент:</strong> {userDetails.name}
                </Typography>
                {currentUser.teachSubject && (
                  <Typography variant="body1">
                    <strong>📚 Пән:</strong> {currentUser.teachSubject?.subName}
                  </Typography>
                )}
              </Box>

              <form onSubmit={submitHandler}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    p: 2,
                    border: "2px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    bgcolor: "background.paper",
                  }}
                >
                  {situation === "Student" && (
                    <FormControl fullWidth>
                      <InputLabel>📖 Пәнді таңдаңыз</InputLabel>
                      <Select
                        value={subjectName}
                        label="📖 Пәнді таңдаңыз"
                        onChange={changeHandler}
                        required
                      >
                        {subjectsList ? (
                          subjectsList.map((subject, index) => (
                            <MenuItem key={index} value={subject.subName}>
                              {subject.subName}
                            </MenuItem>
                          ))
                        ) : (
                          <MenuItem value="Пән таңдаңыз">Пән қосыңыз</MenuItem>
                        )}
                      </Select>
                    </FormControl>
                  )}

                  <FormControl fullWidth>
                    <InputLabel>📝 Қатысу жағдайы</InputLabel>
                    <Select
                      value={status}
                      label="📝 Қатысу жағдайы"
                      onChange={(event) => setStatus(event.target.value)}
                      required
                    >
                      <MenuItem value="Present">✅ Қатысты</MenuItem>
                      <MenuItem value="Absent">❌ Жоқ</MenuItem>
                    </Select>
                  </FormControl>

                  <FormControl>
                    <TextField
                      label="📅 Күні"
                      type="date"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      required
                      InputLabelProps={{
                        shrink: true,
                      }}
                    />
                  </FormControl>
                </Box>

                <PurpleButton
                  fullWidth
                  size="large"
                  sx={{
                    mt: 3,
                    py: 1.5,
                    fontSize: "1.1rem",
                    fontWeight: 600,
                  }}
                  variant="contained"
                  type="submit"
                  disabled={loader || success}
                >
                  {loader ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : success ? (
                    <>
                      <CheckCircleIcon sx={{ mr: 1 }} /> Белгіленді
                    </>
                  ) : (
                    "✅ Белгілеу"
                  )}
                </PurpleButton>
              </form>
            </Paper>
          </Box>
          <Popup
            message={message}
            setShowPopup={setShowPopup}
            showPopup={showPopup}
          />
        </>
      )}
    </>
  );
};

export default StudentAttendance;
