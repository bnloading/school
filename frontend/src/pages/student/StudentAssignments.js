import React from "react";
import { useTranslation } from "react-i18next";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Chip,
} from "@mui/material";

const sampleAssignments = [
  {
    titleKz: "Алгебра – 5 есеп",
    titleRu: "Алгебра – 5 задач",
    subjectKz: "Математика",
    subjectRu: "Математика",
    dueDate: "2026-02-02",
    statusKey: "assignments.statusNew",
  },
  {
    titleKz: "Эссе: Қазақ әдебиеті",
    titleRu: "Эссе: Казахская литература",
    subjectKz: "Қазақ тілі",
    subjectRu: "Казахский язык",
    dueDate: "2026-02-04",
    statusKey: "assignments.statusInProgress",
  },
  {
    titleKz: "Lab 3: Web Development",
    titleRu: "Lab 3: Web Development",
    subjectKz: "Информатика",
    subjectRu: "Информатика",
    dueDate: "2026-02-05",
    statusKey: "assignments.statusNew",
  },
];

const StudentAssignments = () => {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === "ru";

  const assignments = sampleAssignments.map((assignment) => ({
    ...assignment,
    title: isRussian ? assignment.titleRu : assignment.titleKz,
    subject: isRussian ? assignment.subjectRu : assignment.subjectKz,
    statusLabel: t(assignment.statusKey),
  }));

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box textAlign="center">
          <Typography variant="h4" fontWeight={800} gutterBottom>
            {t("assignments.studentTitle")}
          </Typography>
          <Typography color="text.secondary">
            {t("assignments.studentSubtitle")}
          </Typography>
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
                    {t("assignments.subjectLabel")}: {assignment.subject}
                  </Typography>
                  <Typography color="text.secondary" mb={2}>
                    {t("assignments.dueDateLabel")}: {assignment.dueDate}
                  </Typography>
                  <Chip
                    label={assignment.statusLabel}
                    color={
                      assignment.statusKey === "assignments.statusInProgress"
                        ? "warning"
                        : "primary"
                    }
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

export default StudentAssignments;
