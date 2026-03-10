import React, { useEffect, useMemo, useState } from "react";
import {
  alpha,
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
} from "@mui/material";
import {
  MenuBook,
  Assignment as AssignmentIcon,
  CheckCircle,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { calculateOverallAttendancePercentage } from "../../components/attendanceCalculator";
import CustomPieChart from "../../components/CustomPieChart";
import { getUserDetails } from "../../redux/userRelated/userHandle";
import SeeNotice from "../../components/SeeNotice";
import CountUp from "react-countup";
import { getSubjectList } from "../../redux/sclassRelated/sclassHandle";

const StudentHomePage = () => {
  const dispatch = useDispatch();

  const { userDetails, currentUser, loading, response } = useSelector(
    (state) => state.user,
  );
  const { subjectsList } = useSelector((state) => state.sclass);

  const [subjectAttendance, setSubjectAttendance] = useState([]);

  const classID = currentUser.sclassName._id;

  useEffect(() => {
    dispatch(getUserDetails(currentUser._id, "Student"));
    dispatch(getSubjectList(classID, "ClassSubjects"));
  }, [dispatch, currentUser._id, classID]);

  const numberOfSubjects = subjectsList && subjectsList.length;

  useEffect(() => {
    if (userDetails) {
      setSubjectAttendance(userDetails.attendance || []);
    }
  }, [userDetails]);

  const overallAttendancePercentage =
    calculateOverallAttendancePercentage(subjectAttendance);
  const overallAbsentPercentage = 100 - overallAttendancePercentage;

  const chartData = useMemo(
    () => [
      { name: "Келді", value: overallAttendancePercentage },
      { name: "Келмеді", value: overallAbsentPercentage },
    ],
    [overallAttendancePercentage, overallAbsentPercentage],
  );

  const StatCard = ({ icon, title, value, color, suffix = "" }) => (
    <Card
      sx={{
        height: "100%",
        background: `linear-gradient(135deg, ${alpha(
          color,
          0.05,
        )} 0%, ${alpha(color, 0.15)} 100%)`,
        border: `1px solid ${alpha(color, 0.1)}`,
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: `0 12px 24px ${alpha(color, 0.2)}`,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          display="flex"
          alignItems="flex-start"
          justifyContent="space-between"
        >
          <Box flex={1}>
            <Typography
              variant="body2"
              color="text.secondary"
              fontWeight={600}
              mb={1}
            >
              {title}
            </Typography>
            <Typography variant="h3" fontWeight={800} color={color}>
              <CountUp start={0} end={Number(value) || 0} duration={2} />
              {suffix}
            </Typography>
          </Box>
          <Avatar
            sx={{
              bgcolor: color,
              width: 56,
              height: 56,
              boxShadow: `0 8px 16px ${alpha(color, 0.3)}`,
            }}
          >
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Welcome Header */}
      <Box mb={4} textAlign="center">
        <Typography variant="h3" fontWeight={800} gutterBottom color="primary">
          👋 Сәлем, {currentUser?.name || "Оқушы"}!
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Бүгінгі күн:{" "}
          {new Date().toLocaleDateString("kk-KZ", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<MenuBook sx={{ fontSize: 40 }} />}
            title="📚 Менің пәндерім"
            value={numberOfSubjects}
            color="#3b82f6"
            suffix=" пән"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<AssignmentIcon sx={{ fontSize: 40 }} />}
            title="📝 Тапсырмалар"
            value={24}
            color="#8b5cf6"
            suffix=" тапсырма"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<CheckCircle sx={{ fontSize: 40 }} />}
            title="✅ Қатысу көрсеткіші"
            value={overallAttendancePercentage.toFixed(0)}
            color="#10b981"
            suffix="%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              height: "100%",
              background: `linear-gradient(135deg, ${alpha(
                "#f59e0b",
                0.05,
              )} 0%, ${alpha("#f59e0b", 0.15)} 100%)`,
              border: `1px solid ${alpha("#f59e0b", 0.1)}`,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: `0 12px 24px ${alpha("#f59e0b", 0.2)}`,
              },
            }}
          >
            <CardContent sx={{ p: 3, height: "100%" }}>
              <Box
                display="flex"
                flexDirection="column"
                justifyContent="space-between"
                height="100%"
              >
                <Typography
                  variant="h6"
                  color="text.secondary"
                  fontWeight={700}
                  mb={2}
                  textAlign="center"
                >
                  📊 Қатысу диаграммасы
                </Typography>
                {response ? (
                  <Typography
                    fontWeight={600}
                    color="text.secondary"
                    textAlign="center"
                  >
                    Деректер табылмады
                  </Typography>
                ) : loading ? (
                  <Typography fontWeight={600} textAlign="center">
                    ⏳ Жүктеліуде...
                  </Typography>
                ) : subjectAttendance &&
                  Array.isArray(subjectAttendance) &&
                  subjectAttendance.length > 0 ? (
                  <Box sx={{ width: "100%", height: 150 }}>
                    <CustomPieChart data={chartData} />
                  </Box>
                ) : (
                  <Typography
                    fontWeight={600}
                    color="text.secondary"
                    textAlign="center"
                  >
                    Деректер жоқ
                  </Typography>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Notices Section */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 4,
              border: "2px solid",
              borderColor: "divider",
              borderRadius: 3,
              boxShadow: 3,
            }}
          >
            <Typography variant="h5" fontWeight={700} mb={3} color="primary">
              📢 Хабарландырулар
            </Typography>
            <SeeNotice />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default StudentHomePage;
