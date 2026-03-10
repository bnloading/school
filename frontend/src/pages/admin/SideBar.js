import * as React from "react";
import {
  Divider,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Box,
  alpha,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AnnouncementOutlinedIcon from "@mui/icons-material/AnnouncementOutlined";
import ClassOutlinedIcon from "@mui/icons-material/ClassOutlined";
import SupervisorAccountOutlinedIcon from "@mui/icons-material/SupervisorAccountOutlined";
import ReportIcon from "@mui/icons-material/Report";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

const SideBar = () => {
  const location = useLocation();

  const MenuItem = ({ to, icon: Icon, text, paths = [] }) => {
    const isActive =
      location.pathname === to ||
      paths.some((path) => location.pathname.startsWith(path));

    return (
      <ListItemButton
        component={Link}
        to={to}
        sx={{
          borderRadius: 2,
          mx: 1,
          mb: 0.5,
          transition: "all 0.2s ease",
          backgroundColor: isActive
            ? (theme) => alpha(theme.palette.primary.main, 0.12)
            : "transparent",
          "&:hover": {
            backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08),
          },
        }}
      >
        <ListItemIcon>
          <Icon
            sx={{
              color: isActive ? "primary.main" : "text.secondary",
              transition: "color 0.2s ease",
            }}
          />
        </ListItemIcon>
        <ListItemText
          primary={text}
          primaryTypographyProps={{
            fontWeight: isActive ? 700 : 500,
            fontSize: "0.95rem",
            color: isActive ? "primary.main" : "text.primary",
          }}
        />
      </ListItemButton>
    );
  };

  return (
    <Box sx={{ py: 2 }}>
      <React.Fragment>
        <MenuItem
          to="/"
          icon={HomeIcon}
          text="🏠 Басты бет"
          paths={["/Admin/dashboard"]}
        />
        <MenuItem
          to="/Admin/classes"
          icon={ClassOutlinedIcon}
          text="📚 Сыныптар"
          paths={["/Admin/classes"]}
        />
        <MenuItem
          to="/Admin/subjects"
          icon={AssignmentIcon}
          text="📖 Пәндер"
          paths={["/Admin/subjects"]}
        />
        <MenuItem
          to="/Admin/teachers"
          icon={SupervisorAccountOutlinedIcon}
          text="👨‍🏫 Мұғалімдер"
          paths={["/Admin/teachers"]}
        />
        <MenuItem
          to="/Admin/students"
          icon={PersonOutlineIcon}
          text="👨‍🎓 Оқушылар"
          paths={["/Admin/students"]}
        />
        <MenuItem
          to="/Admin/schedule"
          icon={CalendarTodayIcon}
          text="📅 Сабақ кестесі"
          paths={["/Admin/schedule"]}
        />
        <MenuItem
          to="/Admin/notices"
          icon={AnnouncementOutlinedIcon}
          text="📢 Хабарландырулар"
          paths={["/Admin/notices"]}
        />
        <MenuItem
          to="/Admin/complains"
          icon={ReportIcon}
          text="💬 Шағымдар"
          paths={["/Admin/complains"]}
        />
      </React.Fragment>

      <Divider sx={{ my: 2, mx: 2 }} />

      <React.Fragment>
        <ListSubheader
          component="div"
          sx={{
            backgroundColor: "transparent",
            fontWeight: 700,
            fontSize: "0.75rem",
            color: "text.secondary",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            px: 3,
            mb: 1,
          }}
        >
          👤 Аккаунт
        </ListSubheader>
        <MenuItem
          to="/Admin/profile"
          icon={AccountCircleOutlinedIcon}
          text="Профиль"
          paths={["/Admin/profile"]}
        />
        <MenuItem
          to="/logout"
          icon={ExitToAppIcon}
          text="Шығу"
          paths={["/logout"]}
        />
      </React.Fragment>
    </Box>
  );
};

export default SideBar;
