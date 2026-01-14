import React from "react";
import Doctor from "../Assets/doctor-group.png";
import SolutionStep from "./SolutionStep";
import "../Styles/About.css";

function About() {
  return (
    <div className="about-section" id="about">
      <div className="about-image-content">
        <img src={Doctor} alt="Doctor Group" className="about-image1" />
      </div>

      <div className="about-text-content">
        <h3 className="about-title">
          <span>Giới thiệu về chúng tôi</span>
        </h3>
        <p className="about-description">
          Chào mừng bạn đến với Health Plus, đối tác đáng tin cậy của bạn cho dịch vụ chăm sóc sức khỏe dễ tiếp cận và được cá nhân hóa. Các bác sĩ chuyên khoa của chúng tôi cung cấp dịch vụ tư vấn trực tuyến và các dịch vụ chuyên khoa, ưu tiên sức khỏe của bạn. Hãy đồng hành cùng chúng tôi trên
          hành trình hướng tới một cuộc sống khỏe mạnh hơn.
        </p>

        <h4 className="about-text-title">Giải pháp của bạn</h4>

        <SolutionStep
          title="Chọn các chuyên gia của chúng tôi"
          description="Tìm chuyên gia phù hợp và đặt lịch hẹn dễ dàng tại Health Plus. Các bác sĩ chuyên khoa ưu tiên sức khỏe của bạn, cung cấp dịch vụ chăm sóc phù hợp."
        />

        <SolutionStep
          title="Tạo lịch trình khám"
          description="Hãy chọn ngày và giờ phù hợp nhất với bạn và để đội ngũ chuyên gia y tế tận tâm của chúng tôi đảm bảo sức khỏe của bạn bằng dịch vụ chăm sóc cá nhân."
        />

        <SolutionStep
          title="Nhận giải pháp của bạn"
          description="Các bác sĩ và chuyên gia giàu kinh nghiệm của chúng tôi luôn sẵn sàng cung cấp lời khuyên chuyên môn và kế hoạch điều trị cá nhân hóa, giúp bạn đạt được sức khỏe tốt nhất có thể."
        />
      </div>
    </div>
  );
}

export default About;
