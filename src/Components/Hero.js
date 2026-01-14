import React, { useEffect, useState } from "react";
import Doctor from "../Assets/backgroundpicture.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarCheck, faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import "../Styles/Hero.css";

function Hero() {
  const navigate = useNavigate();
  const [goUp, setGoUp] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookAppointmentClick = () => {
    navigate("/appointment");
  };

  useEffect(() => {
    const onPageScroll = () => {
      if (window.scrollY > 600) {
        setGoUp(true);
      } else {
        setGoUp(false);
      }
    };
    window.addEventListener("scroll", onPageScroll);

    return () => {
      window.removeEventListener("scroll", onPageScroll);
    };
  }, []);

  return (
    <div className="section-container">
      <div className="hero-section">
        <div className="text-section">
          <p className="text-headline">❤️ Sức khỏe là trên hết</p>
          <h2 className="text-title">Tìm bác sĩ của bạn và đặt lịch hẹn</h2>
          <p className="text-descritpion">
            Trò chuyện với bác sĩ trực tuyến và nhận tư vấn y tế, đơn thuốc trực
            tuyến, đơn thuốc bổ sung và ghi chú y tế chỉ trong vài phút. Dịch vụ
            chăm sóc sức khỏe theo yêu cầu trong tầm tay bạn.
          </p>
          <button
            className="text-appointment-btn"
            type="button"
            onClick={handleBookAppointmentClick}
          >
            <FontAwesomeIcon icon={faCalendarCheck} /> Đặt lịch khám ngay
          </button>
          <div className="text-stats">
            <div className="text-stats-container">
              <p>145k+</p>
              <p>bệnh nhân được tiếp nhận</p>
            </div>

            <div className="text-stats-container">
              <p>50+</p>
              <p>bác sĩ chuyên gia</p>
            </div>

            <div className="text-stats-container">
              <p>10+</p>
              <p>năm kinh nghiệm trong ngành</p>
            </div>
          </div>
        </div>

        <div className="hero-image-section">
          <img className="hero-image1" src={Doctor} alt="Doctor" />
        </div>
      </div>

      <div
        onClick={scrollToTop}
        className={`scroll-up ${goUp ? "show-scroll" : ""}`}
      >
        <FontAwesomeIcon icon={faAngleUp} />
      </div>
    </div>
  );
}

export default Hero;
