import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

const defaultSchedule = [
  {
    day: "Дүйсенбі",
    subject: "Математика",
    time: "09:00 - 09:45",
    room: "101",
    status: "Офлайн",
  },
  {
    day: "Сейсенбі",
    subject: "Физика",
    time: "10:00 - 10:45",
    room: "203",
    status: "Офлайн",
  },
  {
    day: "Сәрсенбі",
    subject: "Информатика",
    time: "12:00 - 12:45",
    room: "Lab 2",
    status: "Онлайн",
  },
  {
    day: "Бейсенбі",
    subject: "Қазақ тілі",
    time: "11:00 - 11:45",
    room: "105",
    status: "Офлайн",
  },
  {
    day: "Жұма",
    subject: "Ағылшын тілі",
    time: "13:00 - 13:45",
    room: "108",
    status: "Онлайн",
  },
];

const ViewSchedule = ({ userType = "User", schedule = defaultSchedule }) => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3, textAlign: "center" }}>
        <Typography variant="h4" fontWeight={800} gutterBottom>
          📅 {userType} сабақ кестесі
        </Typography>
        <Typography color="text.secondary">
          Апта бойынша сабақтардың тізімі көрсетілген.
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ p: 2 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Күн</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Пән</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Уақыт</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Аудитория</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Формат</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {schedule.map((row, index) => (
                <TableRow key={`${row.day}-${index}`}>
                  <TableCell>{row.day}</TableCell>
                  <TableCell>{row.subject}</TableCell>
                  <TableCell>{row.time}</TableCell>
                  <TableCell>{row.room}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      color={row.status === "Онлайн" ? "secondary" : "primary"}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default ViewSchedule;
