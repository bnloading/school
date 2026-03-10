import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  CssBaseline,
  MenuItem,
  Modal,
  TextField,
  Typography,
} from "@mui/material";
import { EmojiEvents, Person, SupervisorAccount } from "@mui/icons-material";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../redux/userRelated/userHandle";
import { useTranslation } from "react-i18next";

const REACT_APP_BASE_URL = "http://localhost:5000";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const { status, response, error } = useSelector((state) => state.user);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");

  const [schools, setSchools] = useState([]);
  const [schoolsLoading, setSchoolsLoading] = useState(false);
  const [schoolsError, setSchoolsError] = useState("");
  const [selectedSchoolId, setSelectedSchoolId] = useState("");

  const [form, setForm] = useState({
    rollNum: "",
    studentName: "",
    email: "",
    password: "",
  });
  const [localError, setLocalError] = useState("");

  const isLoading = status === "loading";

  const roleTitle = useMemo(() => {
    if (selectedRole === "Student") return t("loginPage.studentLogin");
    if (selectedRole === "Teacher") return t("loginPage.teacherLogin");
    if (selectedRole === "Admin") return t("loginPage.adminLogin");
    return "";
  }, [selectedRole, t]);

  useEffect(() => {
    if (status === "failed") {
      setLocalError(response || "Кіру мүмкін болмады");
    } else if (status === "error") {
      setLocalError(error || "Қате орын алды");
    }
  }, [status, response, error]);

  useEffect(() => {
    const loadSchools = async () => {
      setSchoolsLoading(true);
      setSchoolsError("");

      try {
        const result = await axios.get(`${REACT_APP_BASE_URL}/Schools`);
        const list = Array.isArray(result.data) ? result.data : [];
        setSchools(list);
        if (list.length === 1) {
          setSelectedSchoolId(list[0]._id);
        }
      } catch (e) {
        setSchoolsError(
          e?.response?.data?.message ||
            e?.message ||
            "Мектептер тізімін жүктеу мүмкін болмады",
        );
      } finally {
        setSchoolsLoading(false);
      }
    };

    loadSchools();
  }, []);

  const handleRoleSelect = (role) => {
    if (!selectedSchoolId) {
      setLocalError("Алдымен мектепті таңдаңыз");
      return;
    }
    setSelectedRole(role);
    setModalOpen(false);
    setLocalError("");
    setForm({ rollNum: "", studentName: "", email: "", password: "" });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (event) => {
    event.preventDefault();
    setLocalError("");

    if (!selectedSchoolId) {
      setLocalError("Алдымен мектепті таңдаңыз");
      return;
    }

    if (!selectedRole) {
      setLocalError(t("loginPage.errorSelectRole"));
      return;
    }

    if (selectedRole === "Student") {
      if (!form.rollNum.trim() || !form.studentName.trim() || !form.password) {
        setLocalError(t("loginPage.errorFillAll"));
        return;
      }
      dispatch(
        loginUser(
          {
            rollNum: form.rollNum.trim(),
            studentName: form.studentName.trim(),
            password: form.password,
            schoolId: selectedSchoolId,
          },
          "Student",
        ),
      );
      return;
    }

    if (!form.email.trim() || !form.password) {
      setLocalError(t("loginPage.errorEmailPassword"));
      return;
    }

    dispatch(
      loginUser(
        {
          email: form.email.trim(),
          password: form.password,
          schoolId: selectedSchoolId,
        },
        selectedRole,
      ),
    );
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setForgotPasswordMessage("");
    setForgotPasswordError("");

    if (!forgotPasswordEmail.trim()) {
      setForgotPasswordError("Емайлды енгізіңіз");
      return;
    }

    if (!selectedRole) {
      setForgotPasswordError("Рөліңізді таңдаңыз");
      return;
    }

    try {
      // Бұл жерде болашақта backend API қосылады
      // Қазір тек UI көрсетеміз
      setForgotPasswordMessage(
        "Құпия сөзді қалпына келтіру нұсқаулары сіздің емайлыңызға жіберілді!",
      );
      setTimeout(() => {
        setForgotPasswordOpen(false);
        setForgotPasswordEmail("");
        setForgotPasswordMessage("");
      }, 3000);
    } catch (error) {
      setForgotPasswordError("Қате орын алды. Қайта көріңіз.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-50%",
          right: "-50%",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          animation: "float 20s ease-in-out infinite",
        },
        "@keyframes float": {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "50%": { transform: "translate(50px, 50px) rotate(180deg)" },
        },
      }}
    >
      <CssBaseline />

      <Box
        sx={{
          p: 5,
          borderRadius: 6,
          bgcolor: "rgba(255, 255, 255, 0.98)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
          minWidth: 350,
          maxWidth: 420,
          width: "100%",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          backdropFilter: "blur(10px)",
        }}
      >
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h2"
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontSize: "3rem",
              mb: 1,
            }}
          >
            🎓
          </Typography>
        </Box>
        <Typography
          variant="h4"
          fontWeight={800}
          mb={1}
          sx={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Мектеп Жүйесі
        </Typography>
        <Typography variant="body1" color="text.secondary" mb={3}>
          Оқыту басқару платформасы
        </Typography>

        <Box
          sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mb: 3 }}
        >
          <Button
            size="small"
            variant={i18n.language === "kz" ? "contained" : "outlined"}
            onClick={() => i18n.changeLanguage("kz")}
            sx={{
              borderRadius: 3,
              background:
                i18n.language === "kz"
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  : "transparent",
              "&:hover": {
                background:
                  i18n.language === "kz"
                    ? "linear-gradient(135deg, #764ba2 0%, #667eea 100%)"
                    : "rgba(102, 126, 234, 0.1)",
              },
            }}
          >
            🇰🇿 ҚАЗ
          </Button>
          <Button
            size="small"
            variant={i18n.language === "ru" ? "contained" : "outlined"}
            onClick={() => i18n.changeLanguage("ru")}
            sx={{
              borderRadius: 3,
              background:
                i18n.language === "ru"
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  : "transparent",
              "&:hover": {
                background:
                  i18n.language === "ru"
                    ? "linear-gradient(135deg, #764ba2 0%, #667eea 100%)"
                    : "rgba(102, 126, 234, 0.1)",
              },
            }}
          >
            🇷🇺 РУС
          </Button>
        </Box>

        <TextField
          select
          fullWidth
          label={t("loginPage.selectSchool")}
          value={selectedSchoolId}
          onChange={(e) => {
            setSelectedSchoolId(e.target.value);
            setLocalError("");
          }}
          margin="normal"
          disabled={schoolsLoading || isLoading}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
              "&:hover fieldset": {
                borderColor: "#667eea",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#667eea",
                borderWidth: 2,
              },
            },
          }}
        >
          {schools.map((s) => (
            <MenuItem key={s._id} value={s._id}>
              🏫 {s.schoolName}
            </MenuItem>
          ))}
        </TextField>

        {schoolsError && (
          <Alert severity="error" sx={{ mt: 1 }}>
            {schoolsError}
          </Alert>
        )}

        {!schoolsLoading && schools.length === 0 && !schoolsError && (
          <Alert severity="info" sx={{ mt: 1 }}>
            {t("loginPage.noSchools")}
          </Alert>
        )}

        {!selectedRole && (
          <Box sx={{ display: "flex", gap: 1.5, mt: 2 }}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              sx={{
                borderRadius: 3,
                fontWeight: 700,
                fontSize: 16,
                py: 1.4,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
              onClick={() => setModalOpen(true)}
              disabled={isLoading || schoolsLoading || !selectedSchoolId}
            >
              🔐 Кіру
            </Button>

            <Button
              variant="outlined"
              size="large"
              fullWidth
              sx={{
                borderRadius: 3,
                fontWeight: 700,
                fontSize: 16,
                py: 1.4,
                borderWidth: 2,
                borderColor: "#667eea",
                color: "#667eea",
                "&:hover": {
                  borderWidth: 2,
                  borderColor: "#764ba2",
                  background: "rgba(102, 126, 234, 0.1)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
              onClick={() => navigate("/register-school")}
              disabled={isLoading}
            >
              ✨ Тіркелу
            </Button>
          </Box>
        )}

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          aria-labelledby="role-select-title"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              bgcolor: "background.paper",
              borderRadius: 4,
              p: 4,
              minWidth: 320,
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              textAlign: "center",
            }}
          >
            <Typography
              id="role-select-title"
              variant="h6"
              fontWeight={700}
              mb={3}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Рөліңізді таңдаңыз
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Button
                variant="outlined"
                startIcon={<Person />}
                sx={{
                  borderRadius: 3,
                  fontWeight: 600,
                  fontSize: 16,
                  py: 1.5,
                  borderWidth: 2,
                  borderColor: "#667eea",
                  color: "#667eea",
                  "&:hover": {
                    borderWidth: 2,
                    background: "rgba(102, 126, 234, 0.1)",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() => handleRoleSelect("Student")}
              >
                👨‍🎓 Оқушы
              </Button>
              <Button
                variant="outlined"
                startIcon={<EmojiEvents />}
                sx={{
                  borderRadius: 3,
                  fontWeight: 600,
                  fontSize: 16,
                  py: 1.5,
                  borderWidth: 2,
                  borderColor: "#10b981",
                  color: "#10b981",
                  "&:hover": {
                    borderWidth: 2,
                    background: "rgba(16, 185, 129, 0.1)",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() => handleRoleSelect("Teacher")}
              >
                👨‍🏫 Мұғалім
              </Button>
              <Button
                variant="outlined"
                startIcon={<SupervisorAccount />}
                sx={{
                  borderRadius: 3,
                  fontWeight: 600,
                  fontSize: 16,
                  py: 1.5,
                  borderWidth: 2,
                  borderColor: "#f59e0b",
                  color: "#f59e0b",
                  "&:hover": {
                    borderWidth: 2,
                    background: "rgba(245, 158, 11, 0.1)",
                    transform: "scale(1.05)",
                  },
                  transition: "all 0.3s ease",
                }}
                onClick={() => handleRoleSelect("Admin")}
              >
                👔 Әкімші
              </Button>
            </Box>
          </Box>
        </Modal>

        {selectedRole && (
          <Box
            component="form"
            onSubmit={handleLogin}
            sx={{ mt: 2, textAlign: "left" }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              mb={2}
              sx={{
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {roleTitle}
            </Typography>

            {selectedRole === "Student" ? (
              <>
                <TextField
                  fullWidth
                  name="rollNum"
                  label="📋 Тіркеу номері"
                  value={form.rollNum}
                  onChange={handleInputChange}
                  margin="normal"
                  disabled={isLoading}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#667eea",
                        borderWidth: 2,
                      },
                    },
                  }}
                />
                <TextField
                  fullWidth
                  name="studentName"
                  label="👤 Оқушының аты"
                  value={form.studentName}
                  onChange={handleInputChange}
                  margin="normal"
                  disabled={isLoading}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      "&:hover fieldset": {
                        borderColor: "#667eea",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#667eea",
                        borderWidth: 2,
                      },
                    },
                  }}
                />
              </>
            ) : (
              <TextField
                fullWidth
                name="email"
                label="📧 Емайл"
                type="email"
                value={form.email}
                onChange={handleInputChange}
                margin="normal"
                disabled={isLoading}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                      borderWidth: 2,
                    },
                  },
                }}
              />
            )}

            <TextField
              fullWidth
              name="password"
              label="🔒 Құпия сөз"
              type="password"
              value={form.password}
              onChange={handleInputChange}
              margin="normal"
              disabled={isLoading}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                    borderWidth: 2,
                  },
                },
              }}
            />

            {(localError || response || error) && (
              <Typography color="error" fontSize={14} mt={1}>
                {localError || response || error}
              </Typography>
            )}

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isLoading}
              sx={{
                borderRadius: 3,
                fontWeight: 700,
                fontSize: 16,
                py: 1.2,
                mt: 2,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                "&:hover": {
                  background:
                    "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.6)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.3s ease",
              }}
            >
              {isLoading ? (
                <CircularProgress size={22} color="inherit" />
              ) : (
                "🚀 Кіру"
              )}
            </Button>

            <Button
              onClick={() => setSelectedRole(null)}
              color="secondary"
              fullWidth
              disabled={isLoading}
              sx={{
                mt: 1,
                borderRadius: 3,
                "&:hover": {
                  background: "rgba(0,0,0,0.05)",
                },
              }}
            >
              ⬅️ Артқа
            </Button>

            {selectedRole && selectedRole !== "Student" && (
              <Button
                onClick={() => {
                  setForgotPasswordOpen(true);
                  setForgotPasswordEmail("");
                  setForgotPasswordMessage("");
                  setForgotPasswordError("");
                }}
                color="primary"
                fullWidth
                disabled={isLoading}
                sx={{ mt: 1, fontSize: 12 }}
              >
                Құпия сөзді ұмыттыңыз ба?
              </Button>
            )}
          </Box>
        )}

        <Modal
          open={forgotPasswordOpen}
          onClose={() => setForgotPasswordOpen(false)}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              bgcolor: "background.paper",
              borderRadius: 4,
              p: 4,
              minWidth: 320,
              maxWidth: 400,
              boxShadow: 8,
            }}
          >
            <Typography variant="h6" fontWeight={700} mb={2}>
              Құпия сөзді қалпына келтіру
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Емайлыңызды енгізіңіз, біз сізге құпия сөзді қалпына келтіру
              нұсқауларын жібереміз.
            </Typography>

            <Box component="form" onSubmit={handleForgotPassword}>
              <TextField
                fullWidth
                label="Емайл"
                type="email"
                value={forgotPasswordEmail}
                onChange={(e) => setForgotPasswordEmail(e.target.value)}
                margin="normal"
                required
              />

              {forgotPasswordMessage && (
                <Alert severity="success" sx={{ mt: 2 }}>
                  {forgotPasswordMessage}
                </Alert>
              )}

              {forgotPasswordError && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {forgotPasswordError}
                </Alert>
              )}

              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 2, borderRadius: 3 }}
              >
                Жіберу
              </Button>

              <Button
                onClick={() => setForgotPasswordOpen(false)}
                color="secondary"
                fullWidth
                sx={{ mt: 1 }}
              >
                Болдырмау
              </Button>
            </Box>
          </Box>
        </Modal>

        <Typography variant="body2" color="text.secondary" mt={4}>
          © {new Date().getFullYear()} Мектеп Оқыту Жүйесі
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginPage;
