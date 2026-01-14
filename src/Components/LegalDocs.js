import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "../Styles/LegalDocs.css";

function LegalDocs() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  return (
    <div className="legal-section-title">
      <h1 className="legal-siteTitle">
        <Link to="/">
          Health <span className="legal-siteSign">+</span>
        </Link>
      </h1>

      <div className="legal-text-content">
        <p className="legal-title">Thông tin chung</p>
        <p className="legal-description">
          Chào mừng bạn đến với Health Plus, nền tảng chăm sóc sức khỏe trực
          tuyến đáng tin cậy của bạn. Sứ mệnh của chúng tôi là cung cấp các dịch
          vụ chăm sóc sức khỏe dễ tiếp cận và được cá nhân hóa cho những cá nhân
          đang tìm kiếm lời khuyên và điều trị y tế chuyên môn. Bằng cách sử
          dụng nền tảng của chúng tôi, bạn đồng ý với các điều khoản được nêu
          trong Chính sách Quyền riêng tư và Điều khoản Dịch vụ của chúng tôi.
        </p>

        <p className="legal-title">Chính sách riêng tư</p>
        <p className="legal-description">
          Quyền riêng tư của bạn là tối quan trọng đối với chúng tôi. Chính sách
          Quyền riêng tư của chúng tôi nêu rõ cách chúng tôi thu thập, sử dụng
          và bảo vệ thông tin cá nhân và y tế của bạn. Chúng tôi đảm bảo xử lý
          dữ liệu an toàn và bạn có thể tin tưởng rằng thông tin của bạn được
          bảo mật tối đa.
        </p>

        <p className="legal-title">Điều khoản dịch vụ</p>
        <p className="legal-description">
          Khi sử dụng Health Plus, bạn đồng ý với Điều khoản Dịch vụ của chúng
          tôi. Điều này bao gồm các hướng dẫn sử dụng nền tảng của chúng tôi,
          tương tác với bác sĩ và trách nhiệm của cả hai bên. Việc hiểu rõ các
          điều khoản này là rất quan trọng để đảm bảo trải nghiệm mượt mà cho
          tất cả người dùng.
        </p>

        <p className="legal-title">Tư vấn</p>
        <p className="legal-description">
          Nền tảng của chúng tôi kết nối bạn với các bác sĩ chuyên khoa cung cấp
          dịch vụ tư vấn trực tuyến. Những buổi tư vấn này không thay thế cho
          việc khám bệnh trực tiếp, mà là một lựa chọn thuận tiện để được tư vấn
          y tế, kê đơn và hướng dẫn. Việc cung cấp thông tin chính xác và đầy đủ
          là rất quan trọng để nhận được sự chăm sóc tốt nhất.
        </p>

        <p className="legal-title">Heal Plus hoạt động như thế nào</p>
        <p className="legal-description">
          Health Plus được thiết kế để đơn giản hóa việc tiếp cận dịch vụ chăm
          sóc sức khỏe. Bạn có thể chọn một chuyên gia, đặt lịch hẹn và tham gia
          tư vấn trực tuyến. Các chuyên gia của chúng tôi cung cấp lời khuyên cá
          nhân hóa và kế hoạch điều trị được thiết kế riêng theo nhu cầu của
          bạn. Xin lưu ý rằng các trường hợp khẩn cấp cần được chăm sóc y tế
          ngay lập tức và nên được chuyển đến cơ sở y tế tại địa phương.
        </p>
      </div>

      <div className="legal-footer">
        <p>© 2025 Health+. All rights reserved.</p>
      </div>
    </div>
  );
}

export default LegalDocs;
