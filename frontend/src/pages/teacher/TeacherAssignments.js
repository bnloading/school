import React from "react";
import { useTranslation } from "react-i18next";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

const sampleAssignments = [
  {
    titleKz: "Геометрия – Үй жұмысы",
    titleRu: "Геометрия – Домашнее задание",
    className: "10A",
    dueDate: "2026-02-03",
    statusKey: "assignments.statusActive",
  },
  {
    titleKz: "Физика – Тәжірибе",
    titleRu: "Физика – Практика",
    className: "9B",
    dueDate: "2026-02-06",
    statusKey: "assignments.statusActive",
  },
];

const TeacherAssignments = () => {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === "ru";

  const assignments = sampleAssignments.map((assignment) => ({
    ...assignment,
    title: isRussian ? assignment.titleRu : assignment.titleKz,
    statusLabel: t(assignment.statusKey),
  }));

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={800} gutterBottom>
              {t("assignments.teacherTitle")}
            </Typography>
            <Typography color="text.secondary">
              {t("assignments.teacherSubtitle")}
            </Typography>
          </Box>
          <Button variant="contained" startIcon={<AddIcon />}>
            {t("assignments.newAssignment")}
          </Button>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {assignments.length === 0 ? (
          <Grid item xs={12}>
            <Typography align="center" color="text.secondary">
              {t("assignments.empty")}
            </Typography>
          </Grid>
        ) : (
          assignments.map((assignment, index) => (
            <Grid item xs={12} md={6} lg={4} key={index}>
              <Card sx={{ height: "100%", boxShadow: 3 }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {assignment.title}
                  </Typography>
                  <Typography color="text.secondary" mb={1}>
                    {t("assignments.classLabel")}: {assignment.className}
                  </Typography>
                  <Typography color="text.secondary" mb={2}>
                    {t("assignments.dueDateLabel")}: {assignment.dueDate}
                  </Typography>
                  <Chip
                    label={assignment.statusLabel}
                    color="success"
                    size="small"
                  />
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Container>
  );
};

export default TeacherAssignments;
