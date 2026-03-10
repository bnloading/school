import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllNotices } from "../redux/noticeRelated/noticeHandle";
import { Alert, Box, CircularProgress, Paper, Typography } from "@mui/material";
import TableViewTemplate from "./TableViewTemplate";

const SeeNotice = () => {
  const dispatch = useDispatch();

  const { currentUser, currentRole } = useSelector((state) => state.user);
  const { noticesList, loading, error, response } = useSelector(
    (state) => state.notice,
  );

  useEffect(() => {
    if (!currentUser || !currentRole) return;

    const id =
      currentRole === "Admin" ? currentUser._id : currentUser.school?._id;

    if (!id) return;
    dispatch(getAllNotices(id, "Notice"));
  }, [dispatch, currentRole, currentUser]);

  const noticeColumns = useMemo(
    () => [
      { id: "title", label: "Тақырып", minWidth: 170 },
      { id: "details", label: "Не жайлы", minWidth: 100 },
      { id: "date", label: "Күн", minWidth: 170 },
    ],
    [],
  );

  const noticeRows = useMemo(() => {
    if (!Array.isArray(noticesList)) return [];

    return noticesList.map((notice) => {
      const date = new Date(notice.date);
      const dateString = Number.isNaN(date.getTime())
        ? "—"
        : date.toISOString().substring(0, 10);

      return {
        title: notice.title,
        details: notice.details,
        date: dateString,
        id: notice._id,
      };
    });
  }, [noticesList]);

  return (
    <Box>
      <Typography variant="h6" fontWeight={800} mb={2}>
        Ескертулер
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {typeof error === "string" ? error : "Қате орын алды"}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 2 }}>
          <CircularProgress size={20} />
          <Typography color="text.secondary">Күте тұрыңыз…</Typography>
        </Box>
      ) : response ? (
        <Typography color="text.secondary">
          Дәл қазір көрсететін ескертулер жоқ
        </Typography>
      ) : (
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          {Array.isArray(noticesList) && noticesList.length > 0 ? (
            <TableViewTemplate columns={noticeColumns} rows={noticeRows} />
          ) : (
            <Box sx={{ p: 2 }}>
              <Typography color="text.secondary">
                Дәл қазір көрсететін ескертулер жоқ
              </Typography>
            </Box>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default SeeNotice;
