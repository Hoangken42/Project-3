import React from "react";
import DoctorCard from "./DoctorCard";
import profile1 from "../Assets/profile1.png";
import profile2 from "../Assets/profile2.png";
import profile3 from "../Assets/profile3.png";
import profile4 from "../Assets/profile4.png";
import "../Styles/Doctors.css";

function Doctors() {
  return (
    <div className="doctor-section" id="doctors">
      <div className="dt-title-content">
        <h3 className="dt-title">
          <span>Gặp gỡ các bác sĩ của chúng tôi</span>
        </h3>

        <p className="dt-description">
          Gặp gỡ đội ngũ bác sĩ chuyên khoa xuất sắc của chúng tôi, tận tâm cung cấp các dịch vụ chăm sóc sức khỏe hàng đầu tại Health Plus. Hãy tin tưởng vào kiến ​​thức và kinh nghiệm của họ để dẫn dắt bạn đến một cuộc sống khỏe mạnh và hạnh phúc hơn.
        </p>
      </div>

      <div className="dt-cards-content">
        <DoctorCard
          img={profile1}
          name="Dr. Trần Ngọc Lương"
          title="Phẫu thuật tổng quát"
          stars="4.9"
          reviews="1800"
        />
        <DoctorCard
          img={profile2}
          name="Dr. Nguyễn Thị Thùy Dương"
          title="Huyết học"
          stars="4.8"
          reviews="700"
        />
        <DoctorCard
          img={profile3}
          name="Dr. Vũ Thị Thanh Huyền"
          title="Nội tiết học"
          stars="4.7"
          reviews="450"
        />
        <DoctorCard
          img={profile4}
          name="Dr. Phạm Dương Châu"
          title="Răng hàm mặt"
          stars="4.8"
          reviews="500"
        />
      </div>
    </div>
  );
}

export default Doctors;
