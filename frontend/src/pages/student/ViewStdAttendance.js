import React, { useEffect, useState } from "react";
import {
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Paper,
  Table,
  TableBody,
  TableHead,
  Typography,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails } from "../../redux/userRelated/userHandle";
import {
  calculateOverallAttendancePercentage,
  calculateSubjectAttendancePercentage,
  groupAttendanceBySubject,
} from "../../components/attendanceCalculator";

import CustomBarChart from "../../components/CustomBarChart";

import InsertChartIcon from "@mui/icons-material/InsertChart";
import InsertChartOutlinedIcon from "@mui/icons-material/InsertChartOutlined";
import TableChartIcon from "@mui/icons-material/TableChart";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import { StyledTableCell, StyledTableRow } from "../../components/styles";

const ViewStdAttendance = () => {
  const dispatch = useDispatch();

  const { userDetails, currentUser, loading, response, error } = useSelector(
    (state) => state.user,
  );

  useEffect(() => {
    dispatch(getUserDetails(currentUser._id, "Student"));
  }, [dispatch, currentUser._id]);

  if (response) {
    console.log(response);
  } else if (error) {
    console.log(error);
  }

  const [subjectAttendance, setSubjectAttendance] = useState([]);
  const [selectedSection, setSelectedSection] = useState("table");

  useEffect(() => {
    if (userDetails) {
      setSubjectAttendance(userDetails.attendance || []);
    }
  }, [userDetails]);

  const attendanceBySubject = groupAttendanceBySubject(subjectAttendance);

  const overallAttendancePercentage =
    calculateOverallAttendancePercentage(subjectAttendance);

  const subjectData = Object.entries(attendanceBySubject).map(
    ([subName, { subCode, present, sessions }]) => {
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
    },
  );

  const handleSectionChange = (event, newSection) => {
    setSelectedSection(newSection);
  };

  const renderTableSection = () => {
    const formatPercentage = (value, decimals = 2) => {
      const numericValue = Number(value);
      if (!Number.isFinite(numericValue)) {
        return "0.00";
      }
      return numericValue.toFixed(decimals);
    };

    // Create flat list of all attendance records
    const flatAttendanceData = [];
    Object.entries(attendanceBySubject).forEach(
      ([subName, { present, sessions, allData }]) => {
        const subjectAttendancePercentage =
          calculateSubjectAttendancePercentage(present, sessions);
        allData.forEach((record) => {
          flatAttendanceData.push({
            date: record.date,
            subject: subName,
            status: record.status,
            percentage: subjectAttendancePercentage,
          });
        });
      },
    );

    // Sort by date (newest first)
    flatAttendanceData.sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
      <>
        <Typography variant="h4" align="center" gutterBottom>
          📚 Қатысу Журналы
        </Typography>
        <Table sx={{ backgroundColor: "#f5f5f5" }}>
          <TableHead>
            <StyledTableRow sx={{ backgroundColor: "#1a237e" }}>
              <StyledTableCell sx={{ color: "white", fontWeight: "bold" }}>
                📅 Күні
              </StyledTableCell>
              <StyledTableCell sx={{ color: "white", fontWeight: "bold" }}>
                📚 Пән
              </StyledTableCell>
              <StyledTableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                ✅ Қатысты
              </StyledTableCell>
              <StyledTableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                ❌ Жоқ
              </StyledTableCell>
              <StyledTableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                📊 Пайызы
              </StyledTableCell>
            </StyledTableRow>
          </TableHead>
          <TableBody>
            {flatAttendanceData.map((record, index) => {
              const date = new Date(record.date);
              const dateString =
                date.toString() !== "Invalid Date"
                  ? date.toISOString().substring(0, 10)
                  : "Invalid Date";
              const isPresent = record.status === "Present";
              const isAbsent = record.status === "Absent";

              return (
                <StyledTableRow
                  key={index}
                  sx={{
                    backgroundColor: isPresent
                      ? "#e8f5e9"
                      : isAbsent
                        ? "#ffebee"
                        : "#fff",
                    "&:hover": {
                      backgroundColor: isPresent
                        ? "#c8e6c9"
                        : isAbsent
                          ? "#ffcdd2"
                          : "#f0f0f0",
                    },
                  }}
                >
                  <StyledTableCell>{dateString}</StyledTableCell>
                  <StyledTableCell>{record.subject}</StyledTableCell>
                  <StyledTableCell align="center">
                    {isPresent ? "✅ Қатысты" : "—"}
                  </StyledTableCell>
                  <StyledTableCell align="center">
                    {isAbsent ? "❌ Жоқ" : "—"}
                  </StyledTableCell>
                  <StyledTableCell
                    align="center"
                    sx={{
                      fontWeight: "bold",
                      color: isPresent ? "#4caf50" : "#f44336",
                    }}
                  >
                    {formatPercentage(record.percentage)}%
                  </StyledTableCell>
                </StyledTableRow>
              );
            })}
          </TableBody>
        </Table>
        <Box
          sx={{
            mt: 2,
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          📊 Жалпы қатысу пайызы:{" "}
          <span style={{ color: "#1a237e", fontSize: "18px" }}>
            {formatPercentage(overallAttendancePercentage)}%
          </span>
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
      {loading ? (
        <div>Күте тұрыңыз</div>
      ) : (
        <div>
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
            <>
              <Typography variant="h6" gutterBottom component="div">
                Қазіргі уақытта сізде қатысу туралы мәліметтер жоқ
              </Typography>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default ViewStdAttendance;
