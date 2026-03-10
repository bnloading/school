import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
  alpha,
} from "@mui/material";
import {
  People,
  MenuBook,
  Assignment as AssignmentIcon,
  Schedule,
} from "@mui/icons-material";
import SeeNotice from "../../components/SeeNotice";
import CountUp from "react-countup";
import {
  getClassStudents,
  getSubjectDetails,
} from "../../redux/sclassRelated/sclassHandle";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

const TeacherHomePage = () => {
  const dispatch = useDispatch();

  const { currentUser } = useSelector((state) => state.user);
  const { subjectDetails, sclassStudents } = useSelector(
    (state) => state.sclass,
  );

  const classID = currentUser.teachSclass?._id;
  const subjectID = currentUser.teachSubject?._id;

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
    dispatch(getClassStudents(classID));
  }, [dispatch, subjectID, classID]);

  const numberOfStudents = sclassStudents && sclassStudents.length;
  const numberOfSessions = subjectDetails && subjectDetails.sessions;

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
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              fontWeight={600}
              mb={1}
            >
              {title}
            </Typography>
            <Typography variant="h3" fontWeight={800} color={color}>
              <CountUp start={0} end={Number(value) || 0} duration={2.5} />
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
      {/* Header */}
      <Box mb={4} textAlign="center">
        <Typography variant="h3" fontWeight={800} gutterBottom>
          👋 Қош келдіңіз, {currentUser?.name}!
        </Typography>
        <Typography variant="h6" color="text.secondary">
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
            icon={<People sx={{ fontSize: 40 }} />}
            title="👥 Менің сыныбым"
            value={numberOfStudents}
            suffix=" оқушы"
            color="#3b82f6"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<MenuBook sx={{ fontSize: 40 }} />}
            title="📖 Сабақтар"
            value={numberOfSessions}
            suffix=" сабақ"
            color="#8b5cf6"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<AssignmentIcon sx={{ fontSize: 40 }} />}
            title="📝 Тапсырмалар"
            value={24}
            suffix=" тапсырма"
            color="#f59e0b"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<Schedule sx={{ fontSize: 40 }} />}
            title="⏰ Апта сағаты"
            value={30}
            suffix=" сағат"
            color="#10b981"
          />
        </Grid>
      </Grid>

      {/* Notices */}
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
            <Typography
              variant="h5"
              fontWeight={700}
              gutterBottom
              sx={{ mb: 3 }}
            >
              📢 Хабарландырулар
            </Typography>
            <SeeNotice />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default TeacherHomePage;
