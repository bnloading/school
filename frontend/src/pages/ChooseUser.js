import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Grid,
  Paper,
  Box,
  Container,
  CircularProgress,
  Backdrop,
  Typography,
} from "@mui/material";
import { AccountCircle, School, Group } from "@mui/icons-material";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/userRelated/userHandle";
import Popup from "../components/Popup";

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const password = "zxc";

  const { status, currentUser, currentRole } = useSelector(
    (state) => state.user
  );

  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate("/Adminlogin");
      }
    } else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1";
        const studentName = "Dipesh Awasthi";
        const fields = { rollNum, studentName, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate("/Studentlogin");
      }
    } else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else {
        navigate("/Teacherlogin");
      }
    }
  };

  useEffect(() => {
    if (status === "success" || currentUser !== null) {
      if (currentRole === "Admin") {
        navigate("/Admin/dashboard");
      } else if (currentRole === "Student") {
        navigate("/Student/dashboard");
      } else if (currentRole === "Teacher") {
        navigate("/Teacher/dashboard");
      }
    } else if (status === "error") {
      setLoader(false);
      setMessage("Желі қатесі - Network Error");
      setShowPopup(true);
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <StyledContainer>
      <StyledContent>
        <HeaderBox>
          <School sx={{ fontSize: 56, color: "#667eea", mb: 1 }} />
          <Typography
            variant="h3"
            sx={{ fontWeight: "bold", color: "#fff", mb: 1 }}
          >
            🎓 МЕКТЕП
          </Typography>
          <Typography variant="body1" sx={{ color: "rgba(255,255,255,0.9)" }}>
            Оқыту Басқару Жүйесі - Сіз кім?
          </Typography>
        </HeaderBox>

        <Container maxWidth="lg">
          <Grid container spacing={3} justifyContent="center">
            <Grid item xs={12} sm={6} md={4}>
              <StyledCardBox onClick={() => navigateHandler("Student")}>
                <CardIcon>📚</CardIcon>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, color: "#667eea" }}
                >
                  Оқушы
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    mb: 3,
                    textAlign: "center",
                    minHeight: "60px",
                  }}
                >
                  Курс материалдарын, тапсырмаларды зерттеп, бағаларыңызды
                  қараңыз және мұғалімдермен байланысыңыз.
                </Typography>
                <ActionButton>
                  {visitor === "guest"
                    ? "👥 Қонақ ретінде кіру"
                    : "🔐 Оқушы болып кіру"}
                </ActionButton>
              </StyledCardBox>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <StyledCardBox onClick={() => navigateHandler("Teacher")}>
                <CardIcon>👨‍🏫</CardIcon>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, color: "#11998e" }}
                >
                  Мұғалім
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    mb: 3,
                    textAlign: "center",
                    minHeight: "60px",
                  }}
                >
                  Курстарды ұйымдастырыңыз, тапсырмаларды жасаңыз, оқушыларды
                  қойындырыңыз және көрсеткіштерін бақылаңыз.
                </Typography>
                <ActionButton
                  style={{
                    background:
                      "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                  }}
                >
                  {visitor === "guest"
                    ? "👥 Қонақ ретінде кіру"
                    : "🔐 Мұғалім болып кіру"}
                </ActionButton>
              </StyledCardBox>
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <StyledCardBox onClick={() => navigateHandler("Admin")}>
                <CardIcon>👨‍💼</CardIcon>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: "bold", mb: 2, color: "#f5576c" }}
                >
                  Администратор
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#666",
                    mb: 3,
                    textAlign: "center",
                    minHeight: "60px",
                  }}
                >
                  Мектептің деректерін басқарыңыз, оқушыларды, мұғалімдерді,
                  сыныптарды және материалдарды ұйымдастырыңыз.
                </Typography>
                <ActionButton
                  style={{
                    background:
                      "linear-gradient(135deg, #f5576c 0%, #f093fb 100%)",
                  }}
                >
                  {visitor === "guest"
                    ? "👥 Қонақ ретінде кіру"
                    : "🔐 Админ болып кіру"}
                </ActionButton>
              </StyledCardBox>
            </Grid>
          </Grid>
        </Container>
      </StyledContent>

      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </StyledContainer>
  );
};

export default ChooseUser;

const StyledContainer = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem 1rem;
`;

const StyledContent = styled.div`
  width: 100%;
`;

const HeaderBox = styled(Box)`
  text-align: center;
  margin-bottom: 48px;
  animation: slideDown 0.6s ease-out;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const StyledCardBox = styled.div`
  padding: 32px 24px;
  text-align: center;
  background: white;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-12px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 600px) {
    padding: 24px 16px;
  }
`;

const CardIcon = styled.div`
  font-size: 60px;
  margin-bottom: 16px;
  animation: bounce 0.6s ease-in-out;

  @keyframes bounce {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }
`;

const ActionButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  margin-top: auto;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
  }

  &:active {
    transform: scale(0.98);
  }
`;
