import React from "react";
import Doctor from "../Assets/doctor_appointment.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "../Styles/BookAppointment.css";

function BookAppointment() {
  const navigate = useNavigate();

  const handleBookAppointmentClick = () => {
    navigate("/appointment");
  };

  return (
    <div className="ba-section">
      <div className="ba-image-content">
        <img src={Doctor} alt="Doctor Group" className="ba-image1" />
      </div>

      <div className="ba-text-content">
        <h3 className="ba-title">
          <span>Tại sao nên chọn Health Plus</span>
        </h3>
        <p className="ba-description">
          Khám phá những lý do nên chọn Health Plus cho nhu cầu chăm sóc sức
          khỏe của bạn. Trải nghiệm dịch vụ chăm sóc chuyên nghiệp, tiện lợi và
          các giải pháp được cá nhân hóa, đặt sức khỏe của bạn lên hàng đầu. Hãy
          đồng hành cùng chúng tôi trên hành trình hướng đến sức khỏe tốt hơn và
          cuộc sống hạnh phúc hơn.
        </p>

        <p className="ba-checks ba-check-first">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#1E8FFD" }} />{" "}
          Bác sĩ chuyên nghiệp giỏi nhất
        </p>
        <p className="ba-checks">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#1E8FFD" }} />{" "}
          Chăm sóc khẩn cấp
        </p>
        <p className="ba-checks">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#1E8FFD" }} />{" "}
          24/7 Hỗ trợ trực tuyến
        </p>
        <p className="ba-checks ba-check-last">
          <FontAwesomeIcon icon={faCircleCheck} style={{ color: "#1E8FFD" }} />{" "}
          Đăng ký dễ dàng và nhanh chóng
        </p>

        <button
          className="text-appointment-btn"
          type="button"
          onClick={handleBookAppointmentClick}
        >
          <FontAwesomeIcon icon={faCalendarCheck} /> Đặt lịnh khám ngay
        </button>
      </div>
    </div>
  );
}

export default BookAppointment;
