import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../../redux/userRelated/userHandle";
import Popup from "../../../components/Popup";
import { underControl } from "../../../redux/userRelated/userSlice";
import { getAllSclasses } from "../../../redux/sclassRelated/sclassHandle";
import { CircularProgress } from "@mui/material";
import { useTranslation } from "react-i18next";

const AddStudent = ({ situation }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const params = useParams();
  const { t } = useTranslation();

  const userState = useSelector((state) => state.user);
  const { status, currentUser, response, error } = userState;
  const { sclassesList } = useSelector((state) => state.sclass);

  const [name, setName] = useState("");
  const [rollNum, setRollNum] = useState("");
  const [password, setPassword] = useState("");
  const [className, setClassName] = useState("");
  const [sclassName, setSclassName] = useState("");
  const [autoPassword, setAutoPassword] = useState(true);
  const [copyInfo, setCopyInfo] = useState("");

  const generatePassword = () => {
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

  const adminID = currentUser._id;
  const role = "Student";
  const attendance = [];

  useEffect(() => {
    if (situation === "Class") {
      setSclassName(params.id);
    }
  }, [params.id, situation]);

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    dispatch(getAllSclasses(adminID, "Sclass"));
  }, [adminID, dispatch]);

  useEffect(() => {
    if (
      situation === "Student" &&
      !sclassName &&
      Array.isArray(sclassesList) &&
      sclassesList.length === 1
    ) {
      setClassName(sclassesList[0].sclassName);
      setSclassName(sclassesList[0]._id);
    }
  }, [sclassesList, situation, sclassName]);

  useEffect(() => {
    if (autoPassword && !password) {
      setPassword(generatePassword());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPassword]);

  const changeHandler = (event) => {
    if (event.target.value === "Select Class") {
      setClassName("Select Class");
      setSclassName("");
    } else {
      const selectedClass = sclassesList.find(
        (classItem) => classItem.sclassName === event.target.value,
      );
      setClassName(selectedClass.sclassName);
      setSclassName(selectedClass._id);
    }
  };

  const submitHandler = (event) => {
    event.preventDefault();
    if (sclassName === "") {
      setMessage(t("addStudent.errorSelectClass"));
      setShowPopup(true);
    } else {
      const finalPassword = autoPassword
        ? password || generatePassword()
        : password;
      if (autoPassword && !password) {
        setPassword(finalPassword);
      }
      const fields = {
        name,
        rollNum,
        password: finalPassword,
        sclassName,
        adminID,
        role,
        attendance,
      };
      setLoader(true);
      dispatch(registerUser(fields, role));
    }
  };

  useEffect(() => {
    if (status === "added") {
      dispatch(underControl());
      navigate(-1);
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
    <>
      <div className="register">
        <form className="registerForm" onSubmit={submitHandler}>
          <span className="registerTitle">{t("addStudent.title")}</span>
          <label>{t("addStudent.name")}</label>
          <input
            className="registerInput"
            type="text"
            placeholder={t("addStudent.namePlaceholder")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            required
          />

          {situation === "Student" && (
            <>
              <label>{t("addStudent.class")}</label>
              <select
                className="registerInput"
                value={className}
                onChange={changeHandler}
                required
              >
                <option value="Select Class">
                  {t("addStudent.selectClass")}
                </option>
                {sclassesList.map((classItem, index) => (
                  <option key={index} value={classItem.sclassName}>
                    {classItem.sclassName}
                  </option>
                ))}
              </select>
            </>
          )}

          <label>{t("addStudent.rollNum")}</label>
          <input
            className="registerInput"
            type="number"
            placeholder={t("addStudent.rollNumPlaceholder")}
            value={rollNum}
            onChange={(event) => setRollNum(event.target.value)}
            required
          />

          <label>{t("addStudent.password")}</label>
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
              id="autoPasswordStudent"
            />
            <label htmlFor="autoPasswordStudent" style={{ margin: 0 }}>
              {t("forms.autoPassword")}
            </label>
          </div>

          <input
            className="registerInput"
            type="text"
            placeholder={t("addStudent.passwordPlaceholder")}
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

          <button className="registerButton" type="submit" disabled={loader}>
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
    </>
  );
};

export default AddStudent;
