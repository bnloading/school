import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteUser,
  getUserDetails,
  updateUser,
} from "../../../redux/userRelated/userHandle";
import { useNavigate, useParams } from "react-router-dom";
import { getSubjectList } from "../../../redux/sclassRelated/sclassHandle";
import {
  Box,
  Button,
  Collapse,
  IconButton,
  Table,
  TableBody,
  TableHead,
  Typography,
  Tab,
  Paper,
  BottomNavigation,
  BottomNavigationAction,
  Container,
  Chip,
} from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import {
  KeyboardArrowUp,
  KeyboardArrowDown,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import {
  removeStuff,
  updateStudentFields,
} from "../../../redux/studentRelated/studentHandle";
import {
  calculateOverallAttendancePercentage,
  calculateSubjectAttendancePercentage,
  groupAttendanceBySubject,
} from "../../../components/attendanceCalculator";
import CustomBarChart from "../../../components/CustomBarChart";
import CustomPieChart from "../../../components/CustomPieChart";
import { StyledTableCell, StyledTableRow } from "../../../components/styles";

import InsertChartIcon from "@mui/icons-material/InsertChart";
import InsertChartOutlinedIcon from "@mui/icons-material/InsertChartOutlined";
import TableChartIcon from "@mui/icons-material/TableChart";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import Popup from "../../../components/Popup";

const ViewStudent = () => {
  const [showTab, setShowTab] = useState(false);

  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const { userDetails, response, loading, error } = useSelector(
    (state) => state.user,
  );

  const studentID = params.id;
  const address = "Student";

  useEffect(() => {
    dispatch(getUserDetails(studentID, address));
  }, [dispatch, studentID]);

  useEffect(() => {
    if (
      userDetails &&
      userDetails.sclassName &&
      userDetails.sclassName._id !== undefined
    ) {
      dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
    }
  }, [dispatch, userDetails]);

  if (response) {
    console.log(response);
  } else if (error) {
    console.log(error);
  }

  const [name, setName] = useState("");
  const [rollNum, setRollNum] = useState("");
  const [password, setPassword] = useState("");
  const [sclassName, setSclassName] = useState("");
  const [studentSchool, setStudentSchool] = useState("");
  const [subjectMarks, setSubjectMarks] = useState("");
  const [subjectAttendance, setSubjectAttendance] = useState([]);

  const [openStates, setOpenStates] = useState({});

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const handleOpen = (subId) => {
    setOpenStates((prevState) => ({
      ...prevState,
      [subId]: !prevState[subId],
    }));
  };

  const [value, setValue] = useState("1");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [selectedSection, setSelectedSection] = useState("table");
  const handleSectionChange = (event, newSection) => {
    setSelectedSection(newSection);
  };

  const fields =
    password === "" ? { name, rollNum } : { name, rollNum, password };

  useEffect(() => {
    if (userDetails) {
      setName(userDetails.name || "");
      setRollNum(userDetails.rollNum || "");
      setSclassName(userDetails.sclassName || "");
      setStudentSchool(userDetails.school || "");
      setSubjectMarks(userDetails.examResult || "");
      setSubjectAttendance(userDetails.attendance || []);
    }
  }, [userDetails]);

  const submitHandler = (event) => {
    event.preventDefault();
    dispatch(updateUser(fields, studentID, address))
      .then(() => {
        dispatch(getUserDetails(studentID, address));
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const deleteHandler = () => {
    // setMessage("Sorry the delete function has been disabled for now.")
    // setShowPopup(true)

    dispatch(deleteUser(studentID, address)).then(() => {
      navigate(-1);
    });
  };

  const removeHandler = (id, deladdress) => {
    dispatch(removeStuff(id, deladdress)).then(() => {
      dispatch(getUserDetails(studentID, address));
    });
  };

  const removeSubAttendance = (subId) => {
    dispatch(
      updateStudentFields(studentID, { subId }, "RemoveStudentSubAtten"),
    ).then(() => {
      dispatch(getUserDetails(studentID, address));
    });
  };

  const overallAttendancePercentage =
    calculateOverallAttendancePercentage(subjectAttendance);
  const overallAbsentPercentage = 100 - overallAttendancePercentage;

  const chartData = [
    { name: "Present", value: overallAttendancePercentage },
    { name: "Absent", value: overallAbsentPercentage },
  ];

  const subjectData = Object.entries(
    groupAttendanceBySubject(subjectAttendance),
  ).map(([subName, { subCode, present, sessions }]) => {
    const subjectAttendancePercentage = calculateSubjectAttendancePercentage(
      present,
      sessions,
    );
    return {
      subject: subName,
      attendancePercentage: subjectAttendancePercentage,
      totalClasses: sessions,
      attendedClasses: present,
    };
  });

  const StudentAttendanceSection = () => {
    const renderTableSection = () => {
      return (
        <>
          <Typography variant="h5" fontWeight={700} mb={3} color="primary">
            ✅ Сабаққа қатысу
          </Typography>
          <Paper
            sx={{
              p: 2,
              borderRadius: 2,
              border: "2px solid",
              borderColor: "divider",
            }}
          >
            <Table>
              <TableHead>
                <StyledTableRow>
                  <StyledTableCell>📚 Пән</StyledTableCell>
                  <StyledTableCell align="center">✅ Қатысты</StyledTableCell>
                  <StyledTableCell align="center">📊 Барлығы</StyledTableCell>
                  <StyledTableCell align="center">📈 Пайыз</StyledTableCell>
                  <StyledTableCell align="center">🔧 Әрекеттер</StyledTableCell>
                </StyledTableRow>
              </TableHead>
              {Object.entries(groupAttendanceBySubject(subjectAttendance)).map(
                ([subName, { present, allData, subId, sessions }], index) => {
                  const subjectAttendancePercentage =
                    calculateSubjectAttendancePercentage(present, sessions);
                  const percentColor =
                    subjectAttendancePercentage >= 80
                      ? "success"
                      : subjectAttendancePercentage >= 60
                        ? "warning"
                        : "error";
                  return (
                    <TableBody key={index}>
                      <StyledTableRow>
                        <StyledTableCell>
                          <Typography fontWeight={600}>{subName}</Typography>
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          <Chip
                            label={present}
                            color="success"
                            sx={{ fontWeight: 700 }}
                          />
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          <Chip
                            label={sessions}
                            color="default"
                            sx={{ fontWeight: 700 }}
                          />
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          <Chip
                            label={`${subjectAttendancePercentage}%`}
                            color={percentColor}
                            sx={{ fontWeight: 700, minWidth: 70 }}
                          />
                        </StyledTableCell>
                        <StyledTableCell align="center">
                          <Box
                            sx={{
                              display: "flex",
                              gap: 1,
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() => handleOpen(subId)}
                            >
                              {openStates[subId] ? (
                                <KeyboardArrowUp />
                              ) : (
                                <KeyboardArrowDown />
                              )}
                              Толық
                            </Button>
                            <IconButton
                              size="small"
                              onClick={() => removeSubAttendance(subId)}
                              color="error"
                            >
                              <DeleteIcon />
                            </IconButton>
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() =>
                                navigate(
                                  `/Admin/subject/student/attendance/${studentID}/${subId}`,
                                )
                              }
                            >
                              Өзгерту
                            </Button>
                          </Box>
                        </StyledTableCell>
                      </StyledTableRow>
                      <StyledTableRow>
                        <StyledTableCell
                          style={{ paddingBottom: 0, paddingTop: 0 }}
                          colSpan={6}
                        >
                          <Collapse
                            in={openStates[subId]}
                            timeout="auto"
                            unmountOnExit
                          >
                            <Box
                              sx={{
                                margin: 2,
                                p: 2,
                                bgcolor: "grey.50",
                                borderRadius: 2,
                              }}
                            >
                              <Typography
                                variant="h6"
                                fontWeight={700}
                                gutterBottom
                                component="div"
                              >
                                📋 Толық мәлімет
                              </Typography>
                              <Table size="small">
                                <TableHead>
                                  <StyledTableRow>
                                    <StyledTableCell>📅 Күні</StyledTableCell>
                                    <StyledTableCell align="center">
                                      ✅ Статус
                                    </StyledTableCell>
                                  </StyledTableRow>
                                </TableHead>
                                <TableBody>
                                  {allData.map((data, index) => {
                                    const date = new Date(data.date);
                                    const dateString =
                                      date.toString() !== "Invalid Date"
                                        ? date.toISOString().substring(0, 10)
                                        : "Invalid Date";
                                    const statusDisplay =
                                      data.status === "Present"
                                        ? "✅ Қатысты"
                                        : data.status === "Absent"
                                          ? "❌ Жоқ"
                                          : data.status;
                                    return (
                                      <StyledTableRow key={index}>
                                        <StyledTableCell
                                          component="th"
                                          scope="row"
                                        >
                                          {dateString}
                                        </StyledTableCell>
                                        <StyledTableCell align="center">
                                          <Chip
                                            label={statusDisplay}
                                            color={
                                              data.status === "Present"
                                                ? "success"
                                                : "error"
                                            }
                                            size="small"
                                          />
                                        </StyledTableCell>
                                      </StyledTableRow>
                                    );
                                  })}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </StyledTableCell>
                      </StyledTableRow>
                    </TableBody>
                  );
                },
              )}
            </Table>
          </Paper>
          <Box sx={{ mt: 3, p: 2, bgcolor: "primary.50", borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700}>
              📊 Жалпы қатысу: {overallAttendancePercentage.toFixed(2)}%
            </Typography>
          </Box>
          <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => removeHandler(studentID, "RemoveStudentAtten")}
            >
              Барлығын өшіру
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() =>
                navigate("/Admin/students/student/attendance/" + studentID)
              }
            >
              ➕ Қатысу қосу
            </Button>
          </Box>
        </>
      );
    };
    const renderChartSection = () => {
      return (
        <>
          <CustomBarChart
            chartData={subjectData}
            dataKey="attendancePercentage"
          />
        </>
      );
    };
    return (
      <>
        {subjectAttendance &&
        Array.isArray(subjectAttendance) &&
        subjectAttendance.length > 0 ? (
          <>
            {selectedSection === "table" && renderTableSection()}
            {selectedSection === "chart" && renderChartSection()}

            <Paper
              sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
              elevation={3}
            >
              <BottomNavigation
                value={selectedSection}
                onChange={handleSectionChange}
                showLabels
              >
                <BottomNavigationAction
                  label="📊 Таблица"
                  value="table"
                  icon={
                    selectedSection === "table" ? (
                      <TableChartIcon />
                    ) : (
                      <TableChartOutlinedIcon />
                    )
                  }
                />
                <BottomNavigationAction
                  label="📈 Диаграмма"
                  value="chart"
                  icon={
                    selectedSection === "chart" ? (
                      <InsertChartIcon />
                    ) : (
                      <InsertChartOutlinedIcon />
                    )
                  }
                />
              </BottomNavigation>
            </Paper>
          </>
        ) : (
          <Button
            variant="contained"
            sx={styles.styledButton}
            onClick={() =>
              navigate("/Admin/students/student/attendance/" + studentID)
            }
          >
            Қатысушыларды қосу
          </Button>
        )}
      </>
    );
  };

  const StudentMarksSection = () => {
    const renderTableSection = () => {
      return (
        <>
          <Typography variant="h5" fontWeight={700} mb={3} color="primary">
            📊 Пән бағалары
          </Typography>
          <Paper
            sx={{
              p: 2,
              borderRadius: 2,
              border: "2px solid",
              borderColor: "divider",
            }}
          >
            <Table>
              <TableHead>
                <StyledTableRow>
                  <StyledTableCell>📚 Пән</StyledTableCell>
                  <StyledTableCell align="center">💯 Баға</StyledTableCell>
                  <StyledTableCell align="center">✅ Статус</StyledTableCell>
                </StyledTableRow>
              </TableHead>
              <TableBody>
                {subjectMarks.map((result, index) => {
                  if (!result.subName || !result.marksObtained) {
                    return null;
                  }
                  const marks = Number(result.marksObtained);
                  const grade =
                    marks >= 90
                      ? "А"
                      : marks >= 75
                        ? "В"
                        : marks >= 60
                          ? "С"
                          : marks >= 50
                            ? "D"
                            : "F";
                  const gradeColor =
                    marks >= 90
                      ? "success"
                      : marks >= 75
                        ? "info"
                        : marks >= 60
                          ? "warning"
                          : "error";

                  return (
                    <StyledTableRow key={index}>
                      <StyledTableCell>
                        <Typography fontWeight={600}>
                          {result.subName.subName}
                        </Typography>
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <Chip
                          label={`${result.marksObtained} (${grade})`}
                          color={gradeColor}
                          sx={{
                            fontWeight: 700,
                            fontSize: "1rem",
                            minWidth: 80,
                          }}
                        />
                      </StyledTableCell>
                      <StyledTableCell align="center">
                        <CheckCircleIcon
                          color="success"
                          sx={{ fontSize: 28 }}
                        />
                      </StyledTableCell>
                    </StyledTableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Paper>
          <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
            <Button
              variant="contained"
              color="primary"
              sx={{ px: 3, py: 1.5 }}
              onClick={() =>
                navigate("/Admin/students/student/marks/" + studentID)
              }
            >
              ➕ Баға қосу
            </Button>
          </Box>
        </>
      );
    };
    const renderChartSection = () => {
      return (
        <>
          <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
        </>
      );
    };
    return (
      <>
        {subjectMarks &&
        Array.isArray(subjectMarks) &&
        subjectMarks.length > 0 ? (
          <>
            {selectedSection === "table" && renderTableSection()}
            {selectedSection === "chart" && renderChartSection()}

            <Paper
              sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
              elevation={3}
            >
              <BottomNavigation
                value={selectedSection}
                onChange={handleSectionChange}
                showLabels
              >
                <BottomNavigationAction
                  label="📊 Таблица"
                  value="table"
                  icon={
                    selectedSection === "table" ? (
                      <TableChartIcon />
                    ) : (
                      <TableChartOutlinedIcon />
                    )
                  }
                />
                <BottomNavigationAction
                  label="📈 Диаграмма"
                  value="chart"
                  icon={
                    selectedSection === "chart" ? (
                      <InsertChartIcon />
                    ) : (
                      <InsertChartOutlinedIcon />
                    )
                  }
                />
              </BottomNavigation>
            </Paper>
          </>
        ) : (
          <Button
            variant="contained"
            sx={styles.styledButton}
            onClick={() =>
              navigate("/Admin/students/student/marks/" + studentID)
            }
          >
            Баға
          </Button>
        )}
      </>
    );
  };

  const StudentDetailsSection = () => {
    return (
      <div>
        📝 Аты: {userDetails.name}
        <br />
        🔢 Тіркеу номері: {userDetails.rollNum}
        <br />
        🏫 Сынып: {sclassName.sclassName}
        <br />
        🏛️ Мектеп: {studentSchool.schoolName}
        {subjectAttendance &&
          Array.isArray(subjectAttendance) &&
          subjectAttendance.length > 0 && <CustomPieChart data={chartData} />}
        <Button
          variant="contained"
          sx={styles.styledButton}
          onClick={deleteHandler}
        >
          Өшіру
        </Button>
        <br />
        {/* <Button variant="contained" sx={styles.styledButton} className="show-tab" onClick={() => { setShowTab(!showTab) }}>
                    {
                        showTab
                            ? <KeyboardArrowUp />
                            : <KeyboardArrowDown />
                    }
                    Edit Student
                </Button>
                <Collapse in={showTab} timeout="auto" unmountOnExit>
                    <div className="register">
                        <form className="registerForm" onSubmit={submitHandler}>
                            <span className="registerTitle">Ақпаратты өңдеу</span>
                            <label>Аты</label>
                            <input className="registerInput" type="text" placeholder="Атыңызды енгізіңіз..."
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                autoComplete="name" required />

                            <label>Оқушы нөмірі</label>
                            <input className="registerInput" type="number" placeholder="Оқушы нөмірін енгізіңіз..."
                                value={rollNum}
                                onChange={(event) => setRollNum(event.target.value)}
                                required />

                            <label>Password</label>
                            <input className="registerInput" type="password" placeholder="Enter user's password..."
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                autoComplete="new-password" />

                            <button className="registerButton" type="submit" >Жаңарту</button>
                        </form>
                    </div>
                </Collapse> */}
      </div>
    );
  };

  return (
    <>
      {loading ? (
        <>
          <div>Күте тұрыңыз</div>
        </>
      ) : (
        <>
          <Box sx={{ width: "100%", typography: "body1" }}>
            <TabContext value={value}>
              <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <TabList
                  onChange={handleChange}
                  sx={{
                    position: "fixed",
                    width: "100%",
                    bgcolor: "background.paper",
                    zIndex: 1,
                  }}
                >
                  <Tab label="📋 Мәліметтер" value="1" />
                  <Tab label="📚 Қатысу" value="2" />
                  <Tab label="⭐ Бағалар" value="3" />
                </TabList>
              </Box>
              <Container sx={{ marginTop: "3rem", marginBottom: "4rem" }}>
                <TabPanel value="1">
                  <StudentDetailsSection />
                </TabPanel>
                <TabPanel value="2">
                  <StudentAttendanceSection />
                </TabPanel>
                <TabPanel value="3">
                  <StudentMarksSection />
                </TabPanel>
              </Container>
            </TabContext>
          </Box>
        </>
      )}
      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </>
  );
};

export default ViewStudent;

const styles = {
  attendanceButton: {
    marginLeft: "20px",
    backgroundColor: "#270843",
    "&:hover": {
      backgroundColor: "#3f1068",
    },
  },
  styledButton: {
    margin: "20px",
    backgroundColor: "#02250b",
    "&:hover": {
      backgroundColor: "#106312",
    },
  },
};
