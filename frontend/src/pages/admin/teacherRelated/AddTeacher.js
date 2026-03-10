import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getSubjectDetails } from "../../../redux/sclassRelated/sclassHandle";
import Popup from "../../../components/Popup";
import { registerUser } from "../../../redux/userRelated/userHandle";
import { underControl } from "../../../redux/userRelated/userSlice";
import { CircularProgress } from "@mui/material";
import { useTranslation } from "react-i18next";

const AddTeacher = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const subjectID = params.id;

  const { status, response, error } = useSelector((state) => state.user);
  const { subjectDetails } = useSelector((state) => state.sclass);

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
  }, [dispatch, subjectID]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [autoPassword, setAutoPassword] = useState(true);
  const [copyInfo, setCopyInfo] = useState("");

  const generatePassword = () => {
    // Simple, user-friendly password generator (no special chars to avoid input issues)
    const alphabet =
      "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
    let out = "";
    for (let i = 0; i < 10; i += 1) {
      out += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return out;
  };

  const copyToClipboard = async (text) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopyInfo(t("forms.copied"));
      setTimeout(() => setCopyInfo(""), 1500);
    } catch {
      setCopyInfo(t("forms.copyFailed"));
      setTimeout(() => setCopyInfo(""), 1500);
    }
  };

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);

  const role = "Teacher";
  const school = subjectDetails && subjectDetails.school;
  const teachSubject = subjectDetails && subjectDetails._id;
  const teachSclass =
    subjectDetails &&
    subjectDetails.sclassName &&
    subjectDetails.sclassName._id;

  const canSubmit = Boolean(teachSclass && school && teachSubject);

  const submitHandler = (event) => {
    event.preventDefault();

    const finalPassword = autoPassword
      ? password || generatePassword()
      : password;
    if (autoPassword && !password) {
      setPassword(finalPassword);
    }

    const fields = {
      name,
      email,
      password: finalPassword,
      role,
      school,
      teachSubject,
      teachSclass,
    };

    setLoader(true);
    dispatch(registerUser(fields, role));
  };

  useEffect(() => {
    if (autoPassword && !password) {
      setPassword(generatePassword());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPassword]);

  useEffect(() => {
    if (status === "added") {
      dispatch(underControl());
      navigate("/Admin/teachers");
    } else if (status === "failed") {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    } else if (status === "error") {
      setMessage("Network Error");
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, error, response, dispatch]);

  return (
    <div>
      <div className="register">
        <form className="registerForm" onSubmit={submitHandler}>
          <span className="registerTitle">{t("addTeacher.title")}</span>
          <br />
          <label>
            {t("addTeacher.subject")}:{" "}
            {subjectDetails && subjectDetails.subName}
          </label>
          <label>
            {t("addTeacher.class")}:{" "}
            {subjectDetails &&
              subjectDetails.sclassName &&
              subjectDetails.sclassName.sclassName}
          </label>
          <label>{t("addTeacher.name")}</label>
          <input
            className="registerInput"
            type="text"
            placeholder={t("addTeacher.namePlaceholder")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
          />

          <label>{t("addTeacher.email")}</label>
          <input
            className="registerInput"
            type="email"
            placeholder={t("addTeacher.emailPlaceholder")}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <label>{t("addTeacher.password")}</label>
          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              marginBottom: 8,
            }}
          >
            <input
              type="checkbox"
              checked={autoPassword}
              onChange={(e) => setAutoPassword(e.target.checked)}
              id="autoPasswordTeacher"
            />
            <label htmlFor="autoPasswordTeacher" style={{ margin: 0 }}>
              {t("forms.autoPassword")}
            </label>
          </div>

          <input
            className="registerInput"
            type="text"
            placeholder={t("addTeacher.passwordPlaceholder")}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="new-password"
            required
            readOnly={autoPassword}
          />

          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <button
              type="button"
              className="registerButton"
              style={{ flex: 1, padding: 10 }}
              onClick={() => {
                const next = generatePassword();
                setPassword(next);
              }}
              disabled={!autoPassword || loader}
              title={t("forms.regenerate")}
            >
              {t("forms.regenerate")}
            </button>
            <button
              type="button"
              className="registerButton"
              style={{ flex: 1, padding: 10 }}
              onClick={() => copyToClipboard(password)}
              disabled={!password || loader}
              title={t("forms.copy")}
            >
              {t("forms.copy")}
            </button>
          </div>

          {copyInfo ? (
            <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>
              {copyInfo}
            </div>
          ) : null}

          <button
            className="registerButton"
            type="submit"
            disabled={loader || !canSubmit}
          >
            {loader ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              t("forms.add")
            )}
          </button>
        </form>
      </div>
      <Popup
        message={message}
        setShowPopup={setShowPopup}
        showPopup={showPopup}
      />
    </div>
  );
};

export default AddTeacher;
