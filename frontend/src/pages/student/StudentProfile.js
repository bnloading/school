import React from "react";
import styled from "styled-components";
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  Avatar,
  Container,
  Paper,
} from "@mui/material";
import { useSelector } from "react-redux";

const StudentProfile = () => {
  const { currentUser, response, error } = useSelector((state) => state.user);

  if (response) {
    console.log(response);
  } else if (error) {
    console.log(error);
  }

  const sclassName = currentUser.sclassName;
  const studentSchool = currentUser.school;

  return (
    <>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <StyledPaper elevation={3}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <AvatarStyled
                  alt="Student Avatar"
                  sx={{ width: 150, height: 150, fontSize: "3rem" }}
                >
                  {String(currentUser.name).charAt(0)}
                </AvatarStyled>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Typography
                  variant="h4"
                  component="h2"
                  textAlign="center"
                  sx={{ fontWeight: "bold", color: "#1976d2" }}
                >
                  {currentUser.name}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box
                display="flex"
                justifyContent="center"
                gap={2}
                flexWrap="wrap"
              >
                <InfoBadge>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    Оқушы №
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                    {currentUser.rollNum}
                  </Typography>
                </InfoBadge>
                <InfoBadge>
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    Сыныбы
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                    {sclassName.sclassName}
                  </Typography>
                </InfoBadge>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Typography
                  variant="subtitle1"
                  component="p"
                  textAlign="center"
                  sx={{ color: "#666" }}
                >
                  🏫 {studentSchool.schoolName}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </StyledPaper>
        <StyledCard>
          <CardContent>
            <Typography
              variant="h6"
              gutterBottom
              sx={{
                fontWeight: "bold",
                color: "#1976d2",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              📋 Құрамдық ақпарат
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <InfoBox>
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", opacity: 0.8 }}
                  >
                    Туған күні
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    1 қыркүйек, 2000
                  </Typography>
                </InfoBox>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoBox>
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", opacity: 0.8 }}
                  >
                    Жынысы
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    Ер
                  </Typography>
                </InfoBox>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoBox>
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", opacity: 0.8 }}
                  >
                    Емайл
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    test@example.com
                  </Typography>
                </InfoBox>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoBox>
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", opacity: 0.8 }}
                  >
                    Ұялы номер
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    (+7) 747 456 7890
                  </Typography>
                </InfoBox>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoBox>
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", opacity: 0.8 }}
                  >
                    Мекен-жайы
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    Нур-Сұлтан қ., Пушкина к-сі 11
                  </Typography>
                </InfoBox>
              </Grid>
              <Grid item xs={12} sm={6}>
                <InfoBox>
                  <Typography
                    variant="caption"
                    sx={{ color: "#666", opacity: 0.8 }}
                  >
                    Төтенше номер
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    (+7) 747 654 3210
                  </Typography>
                </InfoBox>
              </Grid>
            </Grid>
          </CardContent>
        </StyledCard>
      </Container>
    </>
  );
};

export default StudentProfile;

const AvatarStyled = styled(Avatar)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const StyledPaper = styled(Paper)`
  padding: 32px;
  margin-bottom: 24px;
  background: linear-gradient(
    135deg,
    rgba(102, 126, 234, 0.05) 0%,
    rgba(118, 75, 162, 0.05) 100%
  );
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
`;

const StyledCard = styled(Card)`
  border-radius: 16px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  margin-top: 24px;
`;

const InfoBadge = styled(Box)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 20px;
  border-radius: 8px;
  text-align: center;
  min-width: 120px;
`;

const InfoBox = styled(Box)`
  padding: 12px;
  background: #f5f5f5;
  border-radius: 8px;
  border-left: 4px solid #1976d2;
`;
