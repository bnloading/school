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
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AnnouncementOutlinedIcon from "@mui/icons-material/AnnouncementOutlined";
import ClassOutlinedIcon from "@mui/icons-material/ClassOutlined";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

const TeacherSideBar = () => {
  const { t } = useTranslation();
  const { currentUser } = useSelector((state) => state.user);
  const sclassName = currentUser.teachSclass;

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
          text={t("menu.home")}
          paths={["/Teacher/dashboard"]}
        />
        <MenuItem
          to="/Teacher/class"
          icon={ClassOutlinedIcon}
          text={t("menu.classWithName", {
            className: sclassName?.sclassName || "—",
          })}
          paths={["/Teacher/class"]}
        />
        <MenuItem
          to="/Teacher/assignments"
          icon={AssignmentIcon}
          text={t("menu.assignments")}
          paths={["/Teacher/assignments"]}
        />
        <MenuItem
          to="/Teacher/schedule"
          icon={CalendarTodayIcon}
          text={t("menu.schedule")}
          paths={["/Teacher/schedule"]}
        />
        <MenuItem
          to="/Teacher/complain"
          icon={AnnouncementOutlinedIcon}
          text={t("menu.teacherComplain")}
          paths={["/Teacher/complain"]}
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
          {t("menu.account")}
        </ListSubheader>
        <MenuItem
          to="/Teacher/profile"
          icon={AccountCircleOutlinedIcon}
          text={t("menu.profile")}
          paths={["/Teacher/profile"]}
        />
        <MenuItem
          to="/logout"
          icon={ExitToAppIcon}
          text={t("menu.logout")}
          paths={["/logout"]}
        />
      </React.Fragment>
    </Box>
  );
};

export default TeacherSideBar;
