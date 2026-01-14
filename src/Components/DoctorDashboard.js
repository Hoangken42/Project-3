import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/DoctorDashboard.css";

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState([]); // Khởi tạo useNavigate để sử dụng cho việc chuyển hướng
  const navigate = useNavigate();

  useEffect(() => {
    // Lưu ý: Hiện tại bạn đang lấy dữ liệu từ localStorage.
    // Trong phiên bản Backend đã sửa, bạn cần lấy từ API.
    const stored = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(stored);
  }, []);

  const handleDelete = (id) => {
    const updated = appointments.filter((a) => a.id !== id);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);
  }; // --- HÀM XỬ LÝ ĐĂNG XUẤT MỚI ---

  const handleLogout = () => {
    // 1. Xóa Token (JWT) và thông tin người dùng khỏi Local Storage
    localStorage.removeItem("token");
    localStorage.removeItem("doctorInfo"); // Xóa bất kỳ thông tin nào khác của bác sĩ // 2. Chuyển hướng người dùng về trang đăng nhập // Sử dụng đường dẫn tương đối (hoặc '/login' nếu bạn không dùng basename)
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      {/* NÚT ĐĂNG XUẤT ĐƯỢC THÊM VÀO ĐÂY */}
      <div style={{ textAlign: "right", padding: "10px 0" }}>
        <button
          onClick={handleLogout}
          className="logout-btn"
          style={{
            padding: "8px 15px",
            backgroundColor: "#dc3545",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Đăng Xuất
        </button>
      </div>
            <h1 className="dashboard-title">Dashboard Bác sĩ</h1>     {" "}
      {appointments.length === 0 ? (
        <p className="empty-message">Chưa có lịch hẹn nào.</p>
      ) : (
        <table className="dashboard-table">
                   {" "}
          <thead>
                       {" "}
            <tr>
                            <th>Tên bệnh nhân</th>             {" "}
              <th>Số điện thoại</th>              <th>Giới tính</th>           
                <th>Thời gian hẹn</th>              <th>Liên lạc qua</th>       
                    <th>Thao tác</th>           {" "}
            </tr>
                     {" "}
          </thead>
                   {" "}
          <tbody>
                       {" "}
            {appointments.map((a) => (
              <tr key={a.id}>
                                <td>{a.patientName}</td>               {" "}
                <td>{a.patientNumber}</td>               {" "}
                <td>
                                   {" "}
                  {a.patientGender === "male"
                    ? "Nam"
                    : a.patientGender === "female"
                    ? "Nữ"
                    : "Riêng tư"}
                                 {" "}
                </td>
                                <td>{a.appointmentTime}</td>               {" "}
                <td>
                  {a.preferredMode === "voice" ? "Gọi thoại" : "Gọi video"}
                </td>
                               {" "}
                <td>
                                   {" "}
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="delete-btn"
                  >
                                        Xóa                  {" "}
                  </button>
                                 {" "}
                </td>
                             {" "}
              </tr>
            ))}
                     {" "}
          </tbody>
                 {" "}
        </table>
      )}
         {" "}
    </div>
  );
}
