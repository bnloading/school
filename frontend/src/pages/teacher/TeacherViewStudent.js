import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails } from "../../redux/userRelated/userHandle";
import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Button,
  Collapse,
  Table,
  TableBody,
  TableHead,
  Typography,
} from "@mui/material";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import {
  calculateOverallAttendancePercentage,
  calculateSubjectAttendancePercentage,
  groupAttendanceBySubject,
} from "../../components/attendanceCalculator";
import CustomPieChart from "../../components/CustomPieChart";
import { PurpleButton } from "../../components/buttonStyles";
import { StyledTableCell, StyledTableRow } from "../../components/styles";

const TeacherViewStudent = () => {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const { currentUser, userDetails, response, loading, error } = useSelector(
    (state) => state.user,
  );

  const address = "Student";
  const studentID = params.id;
  const teachSubject = currentUser.teachSubject?.subName;
  const teachSubjectID = currentUser.teachSubject?._id;

  useEffect(() => {
    dispatch(getUserDetails(studentID, address));
  }, [dispatch, studentID]);

  if (response) {
    console.log(response);
  } else if (error) {
    console.log(error);
  }

  const [sclassName, setSclassName] = useState("");
  const [studentSchool, setStudentSchool] = useState("");
  const [subjectMarks, setSubjectMarks] = useState("");
  const [subjectAttendance, setSubjectAttendance] = useState([]);

  const [openStates, setOpenStates] = useState({});

  const handleOpen = (subId) => {
    setOpenStates((prevState) => ({
      ...prevState,
      [subId]: !prevState[subId],
    }));
  };

  useEffect(() => {
    if (userDetails) {
      setSclassName(userDetails.sclassName || "");
      setStudentSchool(userDetails.school || "");
      setSubjectMarks(userDetails.examResult || "");
      setSubjectAttendance(userDetails.attendance || []);
    }
  }, [userDetails]);

  const overallAttendancePercentage =
    calculateOverallAttendancePercentage(subjectAttendance);
  const overallAbsentPercentage = 100 - overallAttendancePercentage;

  const chartData = [
    { name: "Келді", value: overallAttendancePercentage },
    { name: "Келмеді", value: overallAbsentPercentage },
  ];

  const { t } = useTranslation();
  return (
    <>
      {loading ? (
        <>
          <div>{t("loading") || "Күте тұрыңыз..."}</div>
        </>
      ) : (
        <div>
          {t("student_name") || "Аты жөні"}: {userDetails.name}
          <br />
          {t("registration_number") || "Тіркеу нөмері"}: {userDetails.rollNum}
          <br />
          {t("class") || "Сынып"}: {sclassName.sclassName}
          <br />
          {t("university") || "Универ"}: {studentSchool.schoolName}
          <br />
          <br />
          <h3>{t("attendance") || "Сабаққа Қатысу:"}</h3>
          {subjectAttendance &&
            Array.isArray(subjectAttendance) &&
            subjectAttendance.length > 0 && (
              <>
                {Object.entries(
                  groupAttendanceBySubject(subjectAttendance),
                ).map(
                  ([subName, { present, allData, subId, sessions }], index) => {
                    if (subName === teachSubject) {
                      const subjectAttendancePercentage =
                        calculateSubjectAttendancePercentage(present, sessions);

                      return (
                        <Table key={index}>
                          <TableHead>
                            <StyledTableRow>
                              <StyledTableCell>
                                {t("subject") || "Сабақ"}
                              </StyledTableCell>
                              <StyledTableCell>
                                {t("present") || "Қазіргі"}
                              </StyledTableCell>
                              <StyledTableCell>
                                {t("total_semester") || "Жалпы семестр"}
                              </StyledTableCell>
                              <StyledTableCell>
                                {t("attendance_percent") ||
                                  "Сабаққа қатысу пайызы"}
                              </StyledTableCell>
                              <StyledTableCell align="center">
                                {t("actions") || "Әрекеттер"}
                              </StyledTableCell>
                            </StyledTableRow>
                          </TableHead>

                          <TableBody>
                            <StyledTableRow>
                              <StyledTableCell>{subName}</StyledTableCell>
                              <StyledTableCell>{present}</StyledTableCell>
                              <StyledTableCell>{sessions}</StyledTableCell>
                              <StyledTableCell>
                                {subjectAttendancePercentage}%
                              </StyledTableCell>
                              <StyledTableCell align="center">
                                <Button
                                  variant="contained"
                                  onClick={() => handleOpen(subId)}
                                >
                                  {openStates[subId] ? (
                                    <KeyboardArrowUp />
                                  ) : (
                                    <KeyboardArrowDown />
                                  )}
                                  {t("details") || "Толығырақ"}
                                </Button>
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
                                  <Box sx={{ margin: 1 }}>
                                    <Typography
                                      variant="h6"
                                      gutterBottom
                                      component="div"
                                    >
                                      {t("attendance_details") ||
                                        "Сабаққа қатысу туралы мәліметтер"}
                                    </Typography>
                                    <Table size="small" aria-label="purchases">
                                      <TableHead>
                                        <StyledTableRow>
                                          <StyledTableCell>Күн</StyledTableCell>
                                          <StyledTableCell align="right">
                                            Статус
                                          </StyledTableCell>
                                        </StyledTableRow>
                                      </TableHead>
                                      <TableBody>
                                        {allData.map((data, index) => {
                                          const date = new Date(data.date);
                                          const dateString =
                                            date.toString() !== "Invalid Date"
                                              ? date
                                                  .toISOString()
                                                  .substring(0, 10)
                                              : "Invalid Date";
                                          return (
                                            <StyledTableRow key={index}>
                                              <StyledTableCell
                                                component="th"
                                                scope="row"
                                              >
                                                {dateString}
                                              </StyledTableCell>
                                              <StyledTableCell align="right">
                                                {data.status}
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
                        </Table>
                      );
                    } else {
                      return null;
                    }
                  },
                )}
                <div>
                  Жалпы сабаққа қатысу пайызы:{" "}
                  {overallAttendancePercentage.toFixed(2)}%
                </div>

                <CustomPieChart data={chartData} />
              </>
            )}
          <br />
          <br />
          <Button
            variant="contained"
            onClick={() =>
              navigate(
                `/Teacher/class/student/attendance/${studentID}/${teachSubjectID}`,
              )
            }
          >
            Қатысушыларды қосу
          </Button>
          <br />
          <br />
          <br />
          <h3>Сабақ бағалары:</h3>
          {subjectMarks &&
            Array.isArray(subjectMarks) &&
            subjectMarks.length > 0 && (
              <>
                {subjectMarks.map((result, index) => {
                  if (
                    !result ||
                    !result.subName ||
                    result.marksObtained == null
                  ) {
                    return null;
                  }
                  if (result.subName.subName === teachSubject) {
                    return (
                      <Table key={index}>
                        <TableHead>
                          <StyledTableRow>
                            <StyledTableCell>Сабақ</StyledTableCell>
                            <StyledTableCell>Баға</StyledTableCell>
                          </StyledTableRow>
                        </TableHead>
                        <TableBody>
                          <StyledTableRow>
                            <StyledTableCell>
                              {result.subName.subName}
                            </StyledTableCell>
                            <StyledTableCell>
                              {result.marksObtained}
                            </StyledTableCell>
                          </StyledTableRow>
                        </TableBody>
                      </Table>
                    );
                  }
                  return null;
                })}
              </>
            )}
          <PurpleButton
            variant="contained"
            onClick={() =>
              navigate(
                `/Teacher/class/student/marks/${studentID}/${teachSubjectID}`,
              )
            }
          >
            Баға қою
          </PurpleButton>
          <br />
          <br />
          <br />
        </div>
      )}
    </>
  );
};

export default TeacherViewStudent;
