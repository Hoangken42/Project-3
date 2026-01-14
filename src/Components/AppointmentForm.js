import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Styles/AppointmentForm.css";
import { ToastContainer, toast } from "react-toastify";

function AppointmentForm() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const [patientName, setPatientName] = useState("");
  const [patientNumber, setPatientNumber] = useState("");
  const [patientGender, setPatientGender] = useState("default");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [preferredMode, setPreferredMode] = useState("default");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate form inputs
    const errors = {};
    if (!patientName.trim()) {
      errors.patientName = "Bắt buộc phải ghi tên bệnh nhân";
    } else if (patientName.trim().length < 8) {
      errors.patientName = "Tên bệnh nhân phải có tối thiểu 8 kí tự";
    }

    if (!patientNumber.trim()) {
      errors.patientNumber = "Số điện thoại liên lạc bắt buộc phải có";
    } else if (patientNumber.trim().length !== 10) {
      errors.patientNumber = "Số điện thoại bao gồm 10 kí tự";
    }

    if (patientGender === "default") {
      errors.patientGender = "Please select patient gender";
    }
    if (!appointmentTime) {
      errors.appointmentTime = "Thời gian lịch hẹn là bắt buộc";
    } else {
      const selectedTime = new Date(appointmentTime).getTime();
      const currentTime = new Date().getTime();
      if (selectedTime <= currentTime) {
        errors.appointmentTime = "Vui lòng chọn thời gian hẹn trong tương lai";
      }
    }
    if (preferredMode === "default") {
      errors.preferredMode = "Chọn phương thức liên lạc";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // ✅ Lưu lịch hẹn mới
  const newAppointment = {
    id: Date.now(),
    patientName,
    patientNumber,
    patientGender,
    appointmentTime,
    preferredMode,
  };

  const existingAppointments = JSON.parse(localStorage.getItem("appointments")) || [];
  existingAppointments.push(newAppointment);
  localStorage.setItem("appointments", JSON.stringify(existingAppointments));


    // Reset form fields and errors after successful submission
    setPatientName("");
    setPatientNumber("");
    setPatientGender("default");
    setAppointmentTime("");
    setPreferredMode("default");
    setFormErrors({});

    toast.success("Appointment Scheduled !", {
      position: toast.POSITION.TOP_CENTER,
      onOpen: () => setIsSubmitted(true),
      onClose: () => setIsSubmitted(false),
    });
  };

  return (
    <div className="appointment-form-section">
      <h1 className="legal-siteTitle">
        <Link to="/">
          Health <span className="legal-siteSign">+</span>
        </Link>
      </h1>

      <div className="form-container">
        <h2 className="form-title">
          <span>Đặt lịch hẹn online</span>
        </h2>

        <form className="form-content" onSubmit={handleSubmit}>
          <label>
            Tên đầy đủ của bệnh nhân:
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
            />
            {formErrors.patientName && <p className="error-message">{formErrors.patientName}</p>}
          </label>

          <br />
          <label>
            Số điện thoại liên lạc:
            <input
              type="text"
              value={patientNumber}
              onChange={(e) => setPatientNumber(e.target.value)}
              required
            />
            {formErrors.patientNumber && <p className="error-message">{formErrors.patientNumber}</p>}
          </label>

          <br />
          <label>
            Giới tính của bệnh nhân:
            <select
              value={patientGender}
              onChange={(e) => setPatientGender(e.target.value)}
              required
            >
              <option value="default">Select</option>
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
              <option value="private">Thông báo khi gặp bác sĩ</option>
            </select>
            {formErrors.patientGender && <p className="error-message">{formErrors.patientGender}</p>}
          </label>

          <br />
          <label>
            Thời gian hẹn đặt trước:
            <input
              type="datetime-local"
              value={appointmentTime}
              onChange={(e) => setAppointmentTime(e.target.value)}
              required
            />
            {formErrors.appointmentTime && <p className="error-message">{formErrors.appointmentTime}</p>}
          </label>

          <br />
          <label>
            Phương thức liên lạc:
            <select
              value={preferredMode}
              onChange={(e) => setPreferredMode(e.target.value)}
              required
            >
              <option value="default">Select</option>
              <option value="voice">Voice Call</option>
              <option value="video">Video Call</option>
            </select>
            {formErrors.preferredMode && <p className="error-message">{formErrors.preferredMode}</p>}
          </label>

          <br />
          <button type="submit" className="text-appointment-btn">
            Xác nhận lịch khám
          </button>

          <p className="success-message" style={{display: isSubmitted ? "block" : "none"}}>Chi tiết cuộc hẹn đã được gửi đến số điện thoại của bệnh nhân qua tin nhắn SMS.</p>
        </form>
      </div>

      <div className="legal-footer">
        <p>© 2025 Health+. All rights reserved.</p>
      </div>

      <ToastContainer autoClose={5000} limit={1} closeButton={false} />
    </div>
  );
}

export default AppointmentForm;
