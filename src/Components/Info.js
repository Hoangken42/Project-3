import React from "react";
import InformationCard from "./InformationCard";
import {
  faHeartPulse,
  faTruckMedical,
  faTooth,
} from "@fortawesome/free-solid-svg-icons";
import "../Styles/Info.css";

function Info() {
  return (
    <div className="info-section" id="services">
      <div className="info-title-content">
        <h3 className="info-title">
          <span>Mọi thứ chúng tôi sẽ làm</span>
        </h3>
        <p className="info-description">
          Chúng tôi mang dịch vụ chăm sóc sức khỏe đến tận nơi, cung cấp một
          loạt các dịch vụ y tế theo yêu cầu toàn diện, phù hợp với nhu cầu của
          bạn. Nền tảng của chúng tôi cho phép bạn kết nối với các bác sĩ trực
          tuyến giàu kinh nghiệm, những người cung cấp tư vấn y tế chuyên môn,
          kê đơn thuốc trực tuyến và cung cấp dịch vụ nạp thuốc nhanh chóng bất
          cứ khi nào bạn cần.
        </p>
      </div>

      <div className="info-cards-content">
        <InformationCard
          title="Chăm sóc khẩn cấp"
          description="Dịch vụ Chăm sóc Khẩn cấp của chúng tôi được thiết kế để hỗ trợ đáng tin cậy cho bạn trong những tình huống nguy cấp. Cho dù đó là bệnh tật, chấn thương đột ngột, hay bất kỳ vấn đề y tế nào cần được xử lý ngay lập tức, đội ngũ chuyên gia chăm sóc sức khỏe tận tâm của chúng tôi luôn sẵn sàng 24/7 để cung cấp dịch vụ chăm sóc nhanh chóng và hiệu quả."
          icon={faTruckMedical}
        />

        <InformationCard
          title="Điều trị tim mạch"
          description="Đội ngũ bác sĩ tim mạch và chuyên gia y tế giàu kinh nghiệm của chúng tôi sử dụng công nghệ tiên tiến để đánh giá sức khỏe tim mạch của bạn và thiết kế các kế hoạch điều trị cá nhân hóa. Từ các xét nghiệm tầm soát toàn diện đến các can thiệp tiên tiến, chúng tôi cam kết giúp bạn duy trì một trái tim khỏe mạnh và tận hưởng một cuộc sống trọn vẹn."
          icon={faHeartPulse}
        />

        <InformationCard
          title="Chăm sóc nha khoa"
          description="Hãy tự tin mỉm cười với dịch vụ Chăm sóc Răng miệng của chúng tôi đáp ứng mọi nhu cầu sức khỏe răng miệng của bạn. Đội ngũ nha sĩ lành nghề của chúng tôi cung cấp đa dạng các dịch vụ điều trị, từ khám và vệ sinh răng miệng định kỳ đến các thủ thuật thẩm mỹ và phục hồi."
          icon={faTooth}
        />
      </div>
    </div>
  );
}

export default Info;
