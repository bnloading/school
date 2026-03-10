import React from "react";

import {
  Container,
  Grid,
  Box,
  Button,
  Typography,
  Paper,
  Avatar,
  Divider,
  LinearProgress,
} from "@mui/material";
import {
  School,
  Group,
  Assignment,
  EmojiEvents,
  Settings,
  Logout,
} from "@mui/icons-material";
// i18n removed, only Kazakh is used

const Homepage = () => {
  // Example user data
  const user = {
    name: "Арка",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    xp: 2400,
    courses: 24,
    certifications: 18,
  };
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/* Sidebar */}
      <Box
        sx={{
          width: 90,
          bgcolor: "primary.main",
          borderRadius: 5,
          m: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 3,
          boxShadow: 3,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "white",
            color: "primary.main",
            width: 48,
            height: 48,
            mb: 4,
          }}
        >
          <School fontSize="large" />
        </Avatar>
        <SidebarIcon icon={<Group />} />
        <SidebarIcon icon={<Assignment />} />
        <SidebarIcon icon={<EmojiEvents />} />
        <SidebarIcon icon={<Settings />} />
        <SidebarIcon icon={<Logout />} />
      </Box>
      {/* Main Content */}
      <Container maxWidth="xl" sx={{ flex: 1, py: 4 }}>
        <Grid container spacing={4}>
          {/* Welcome and Profile */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 5, mb: 4 }}>
              <Typography variant="h4" fontWeight={700} mb={1}>
                Сәлем, {user.name} 👋
              </Typography>
              <Typography color="text.secondary" mb={2}>
                Қош келдіңіз! Бүгінгі сабақтарыңызды бастауға дайынсыз ба?
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <CourseCard
                    title="Биология молекуласы"
                    percent={79}
                    lessons={21}
                    assignments={5}
                    duration="50 мин"
                    students={312}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <CourseCard
                    title="Түстер теориясы"
                    percent={64}
                    lessons={10}
                    assignments={2}
                    duration="45 мин"
                    students={256}
                  />
                </Grid>
              </Grid>
            </Paper>
            {/* Class List */}
            <Paper sx={{ p: 3, borderRadius: 5, mb: 4 }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Сіздің сыныбыңыз
              </Typography>
              <Box sx={{ display: "flex", gap: 2 }}>
                <ClassCard
                  title="Микробиология қоғамы"
                  lessons={10}
                  assignments={2}
                  duration="45 мин"
                  students={256}
                />
              </Box>
            </Paper>
          </Grid>
          {/* Profile and Stats */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 5, mb: 4, textAlign: "center" }}>
              <Avatar
                src={user.avatar}
                sx={{ width: 80, height: 80, mx: "auto", mb: 2 }}
              />
              <Typography variant="h6" fontWeight={700}>
                {user.name}
              </Typography>
              <Typography color="text.secondary" fontSize={14}>
                Қазақстан, Астана
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Typography color="primary" fontWeight={700} fontSize={28}>
                {user.xp} XP
              </Typography>
              <Typography color="text.secondary" fontSize={14} mb={2}>
                Ұпай
              </Typography>
              <Button variant="contained" color="success" sx={{ mr: 1 }}>
                Ұпай жинау
              </Button>
              <Button variant="outlined">Өткізу</Button>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}
              >
                <Box>
                  <Typography fontWeight={700}>{user.courses}</Typography>
                  <Typography color="text.secondary" fontSize={13}>
                    Курс
                  </Typography>
                </Box>
                <Box>
                  <Typography fontWeight={700}>
                    {user.certifications}
                  </Typography>
                  <Typography color="text.secondary" fontSize={13}>
                    Сертификат
                  </Typography>
                </Box>
              </Box>
            </Paper>
            <Paper
              sx={{
                p: 3,
                borderRadius: 5,
                mb: 4,
                bgcolor: "warning.light",
                color: "black",
              }}
            >
              <Typography fontWeight={700}>Кеңес алу</Typography>
              <Typography fontSize={14}>
                Оқу процесін жақсарту үшін тәлімгермен байланысыңыз
              </Typography>
            </Paper>
            <Paper
              sx={{
                p: 3,
                borderRadius: 5,
                bgcolor: "info.light",
                color: "black",
              }}
            >
              <Typography fontWeight={700}>Мақсат қою</Typography>
              <Typography fontSize={14}>
                Мақсаттар мен ескертулерді орнатыңыз
              </Typography>
            </Paper>
          </Grid>
          {/* Learning Activity Graph Placeholder */}
          <Grid item xs={12}>
            <Paper sx={{ p: 4, borderRadius: 5 }}>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Оқу белсенділігі
              </Typography>
              {/* Replace with real chart */}
              <Box
                sx={{
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "grey.400",
                  fontSize: 24,
                }}
              >
                [График осында болады]
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

// Sidebar icon helper
function SidebarIcon({ icon }) {
  return (
    <Box
      sx={{
        bgcolor: "white",
        color: "primary.main",
        borderRadius: 2,
        p: 1,
        mb: 3,
        boxShadow: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </Box>
  );
}

// Course card
function CourseCard({
  title,
  percent,
  lessons,
  assignments,
  duration,
  students,
}) {
  return (
    <Paper sx={{ p: 3, borderRadius: 4, mb: 2, boxShadow: 2 }}>
      <Typography fontWeight={700} mb={1}>
        {title}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <LinearProgress
          variant="determinate"
          value={percent}
          sx={{
            flex: 1,
            height: 10,
            borderRadius: 5,
            mr: 2,
            bgcolor: "grey.200",
            "& .MuiLinearProgress-bar": { bgcolor: "success.main" },
          }}
        />
        <Typography fontWeight={700} color="success.main">
          {percent}%
        </Typography>
      </Box>
      <Typography fontSize={13} color="text.secondary">
        {lessons} сабақ • {assignments} тапсырма • {duration} • {students}{" "}
        студент
      </Typography>
      <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
        <Button size="small" variant="outlined">
          Өткізу
        </Button>
        <Button size="small" variant="contained">
          Бастау
        </Button>
      </Box>
    </Paper>
  );
}

// Class card
function ClassCard({ title, lessons, assignments, duration, students }) {
  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: 4,
        minWidth: 220,
        boxShadow: 1,
        bgcolor: "warning.light",
      }}
    >
      <Typography fontWeight={700} mb={1}>
        {title}
      </Typography>
      <Typography fontSize={13} color="text.secondary">
        {lessons} сабақ • {assignments} тапсырма • {duration} • {students}{" "}
        студент
      </Typography>
    </Paper>
  );
}

export default Homepage;

// Removed unused StyledText
