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
import { People, Class, School, AttachMoney } from "@mui/icons-material";
import SeeNotice from "../../components/SeeNotice";
import CountUp from "react-countup";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllSclasses } from "../../redux/sclassRelated/sclassHandle";
import { getAllStudents } from "../../redux/studentRelated/studentHandle";
import { getAllTeachers } from "../../redux/teacherRelated/teacherHandle";

const AdminHomePage = () => {
  const dispatch = useDispatch();
  const { studentsList } = useSelector((state) => state.student);
  const { sclassesList } = useSelector((state) => state.sclass);
  const { teachersList } = useSelector((state) => state.teacher);

  const { currentUser } = useSelector((state) => state.user);

  const adminID = currentUser._id;

  useEffect(() => {
    dispatch(getAllStudents(adminID));
    dispatch(getAllSclasses(adminID, "Sclass"));
    dispatch(getAllTeachers(adminID));
  }, [adminID, dispatch]);

  const numberOfStudents = studentsList && studentsList.length;
  const numberOfClasses = sclassesList && sclassesList.length;
  const numberOfTeachers = teachersList && teachersList.length;

  const StatCard = ({ icon, title, value, color, bgColor }) => (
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
      <Box
        mb={4}
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: 4,
          p: 4,
          color: "white",
          boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
        }}
      >
        <Typography variant="h4" fontWeight={800} gutterBottom>
          🎓 Басқару панелі
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.95 }}>
          Қош келдіңіз, {currentUser?.name || "Әкімші"}! Мектеп статистикасын
          көріңіз.
        </Typography>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<People sx={{ fontSize: 30 }} />}
            title="Оқушылар саны"
            value={numberOfStudents}
            color="#3b82f6"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<Class sx={{ fontSize: 30 }} />}
            title="Сыныптар"
            value={numberOfClasses}
            color="#8b5cf6"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<School sx={{ fontSize: 30 }} />}
            title="Мұғалімдер"
            value={numberOfTeachers}
            color="#10b981"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={<AttachMoney sx={{ fontSize: 30 }} />}
            title="Төлемдер"
            value={23000}
            color="#f59e0b"
          />
        </Grid>
      </Grid>

      {/* Notices */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 3,
              border: "1px solid",
              borderColor: "divider",
            }}
          >
            <SeeNotice />
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdminHomePage;
