import React from "react";
import { Box, Container, Paper, Typography } from "@mui/material";
import ViewSchedule from "../../shared/ViewSchedule";

const ShowSchedules = () => {
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box textAlign="center">
          <Typography variant="h4" fontWeight={800} gutterBottom>
            📅 Сабақ кестесін басқару
          </Typography>
          <Typography color="text.secondary">
            Бұл бөлімде әкімші апталық кестені көре алады.
          </Typography>
        </Box>
      </Paper>
      <ViewSchedule userType="Admin" />
    </Container>
  );
};

export default ShowSchedules;
