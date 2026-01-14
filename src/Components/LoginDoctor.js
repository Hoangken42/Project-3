import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import "../Styles/LoginDoctor.css";

// Địa chỉ cơ sở của Backend API
const API_BASE_URL = "http://localhost:5000/api/doctor";

const DoctorAuth = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [alerts, setAlerts] = useState({ type: "", message: "" });
    const [passwordVisible, setPasswordVisible] = useState({});
    const navigate = useNavigate();

    const togglePassword = (id) => {
        setPasswordVisible((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const handleSwitch = (formType) => {
        setIsRegister(formType === "register");
        setAlerts({ type: "", message: "" });
    };

    // ------------------- HÀM XỬ LÝ ĐĂNG NHẬP -------------------
    const handleLogin = async (e) => {
        e.preventDefault();
        setAlerts({ type: "", message: "" }); // Xóa thông báo cũ

        // Lấy dữ liệu từ form bằng name (cần đảm bảo name input khớp)
        const email = e.target.loginEmail.value;
        const password = e.target.loginPassword.value;

        if (!email || !password) {
            return setAlerts({
                type: "error",
                message: "Vui lòng điền đầy đủ thông tin đăng nhập!",
            });
        }

        try {
            const response = await fetch(`${API_BASE_URL}/login`, { // Gọi API Login
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok && data.success && data.token) {
                // Đăng nhập THÀNH CÔNG
                localStorage.setItem('doctorToken', data.token); // <<< LƯU TOKEN
                setAlerts({
                    type: "success",
                    message: "Đăng nhập thành công! Đang chuyển hướng...",
                });

                // Chuyển hướng đến Dashboard sau 1.5 giây
                setTimeout(() => {
                    navigate("/dashboard"); 
                }, 1500); 

            } else {
                // Đăng nhập THẤT BẠI (Do Backend trả về success: false hoặc status lỗi)
                const errorMessage = data.message || "Email hoặc mật khẩu không đúng.";
                setAlerts({
                    type: "error",
                    message: errorMessage,
                });
            }
        } catch (error) {
            console.error('Lỗi kết nối Backend:', error);
            setAlerts({
                type: "error",
                message: "Lỗi kết nối máy chủ. Vui lòng thử lại sau.",
            });
        }
        setTimeout(() => setAlerts({ type: "", message: "" }), 3000); // Tự động xóa thông báo lỗi/thất bại
    };

    // ------------------- HÀM XỬ LÝ ĐĂNG KÝ -------------------
    const handleRegister = async (e) => {
        e.preventDefault();
        setAlerts({ type: "", message: "" }); // Xóa thông báo cũ
        const data = Object.fromEntries(new FormData(e.target).entries());

        // --- Client Validation ---
        if (!data.acceptTerms) {
            return setAlerts({ type: "error", message: "Vui lòng đồng ý với điều khoản sử dụng!" });
        }
        if (data.registerPassword.length < 8) {
            return setAlerts({ type: "error", message: "Mật khẩu phải có ít nhất 8 ký tự!" });
        }
        if (data.registerPassword !== data.registerConfirmPassword) {
            return setAlerts({ type: "error", message: "Mật khẩu xác nhận không khớp!" });
        }
        // -------------------------

        try {
            const response = await fetch(`${API_BASE_URL}/register`, { // Gọi API Register
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: data.registerFirstName,
                    lastName: data.registerLastName,
                    email: data.registerEmail,
                    phone: data.registerPhone,
                    doctorCode: data.registerDoctorCode,
                    specialty: data.registerSpecialty,
                    password: data.registerPassword, // Backend sẽ hash và lưu
                }),
            });

            const responseData = await response.json();

            if (response.ok && responseData.success) {
                // Đăng ký THÀNH CÔNG
                setAlerts({
                    type: "success",
                    message: "Đăng ký thành công! Đang chuyển về màn hình Đăng nhập...",
                });
                
                // Reset form và chuyển về màn hình đăng nhập
                setTimeout(() => {
                    e.target.reset();
                    setIsRegister(false);
                    setAlerts({ type: "", message: "" });
                }, 3000);
                
            } else {
                // Đăng ký THẤT BẠI (VD: Email đã tồn tại, lỗi DB)
                const errorMessage = responseData.message || "Đăng ký thất bại. Vui lòng kiểm tra lại thông tin.";
                setAlerts({
                    type: "error",
                    message: errorMessage,
                });
            }
        } catch (error) {
            console.error('Lỗi kết nối Backend:', error);
            setAlerts({
                type: "error",
                message: "Lỗi kết nối máy chủ. Vui lòng thử lại sau.",
            });
        }
        setTimeout(() => setAlerts({ type: "", message: "" }), 3000);
    };
    
  return (
    <div className="doctor-auth">
      {" "}
      <div className="login-container">
        {" "}
        <div className="login-left">
          {" "}
          <div className="logo">
            {" "}
            <span className="logo-text">Health</span>{" "}
            <span className="logo-plus">+</span>{" "}
          </div>{" "}
          <div className="welcome-text">
            {isRegister ? "Tham gia cùng chúng tôi!" : "Chào mừng Bác sĩ!"}{" "}
          </div>{" "}
          <div className="welcome-description">
            {isRegister
              ? "Đăng ký tài khoản để trở thành một phần của Health Plus. Quản lý bệnh nhân và lịch khám hiệu quả hơn bao giờ hết."
              : "Đăng nhập để truy cập hệ thống quản lý bệnh nhân và lịch khám của bạn. Nền tảng y tế số hàng đầu dành cho chuyên gia y tế."}{" "}
          </div>{" "}
          <div className="medical-icon">⚕️</div>{" "}
        </div>
        <div className="login-right">
          {alerts.message && (
            <div
              className={`alert ${
                alerts.type === "success" ? "success" : "error"
              }`}
            >
              {alerts.message}
            </div>
          )}

          {!isRegister ? (
            // --- FORM ĐĂNG NHẬP ---
            <form id="loginForm" onSubmit={handleLogin}>
              <div className="login-header">
                <h2>Đăng nhập</h2>
                <p>Nhập thông tin đăng nhập của bạn để tiếp tục</p>
              </div>

              <div className="form-group">
                <label>Email hoặc Mã bác sĩ *</label>
                <input
                  type="text"
                  name="loginEmail"
                  placeholder="Nhập email hoặc mã bác sĩ"
                  required
                />
              </div>

              <div className="form-group">
                <label>Mật khẩu *</label>
                <div className="password-container">
                  <input
                    type={passwordVisible.login ? "text" : "password"}
                    name="loginPassword"
                    placeholder="Nhập mật khẩu"
                    required
                  />
                  <span
                    className="password-toggle"
                    onClick={() => togglePassword("login")}
                  >
                    {passwordVisible.login ? "🙈" : "👁️"}
                  </span>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" name="remember" />{" "}
                  <span>Ghi nhớ đăng nhập</span>
                </label>
                <a href="#" className="forgot-password">
                  Quên mật khẩu?
                </a>
              </div>

              <button type="submit" className="login-button">
                Đăng nhập
              </button>

              <div className="divider">hoặc</div>
              <div className="support-text">
                Chưa có tài khoản?{" "}
                <span
                  className="support-link"
                  onClick={() => handleSwitch("register")}
                >
                  Đăng ký ngay
                </span>
              </div>
            </form>
          ) : (
            // --- FORM ĐĂNG KÝ ---
            <form id="registerForm" onSubmit={handleRegister}>
              <div className="login-header">
                <h2>Đăng ký tài khoản</h2>
                <p>Tạo tài khoản mới để tham gia Health Plus</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Họ *</label>
                  <input
                    type="text"
                    name="registerFirstName"
                    placeholder="Nguyễn"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Tên *</label>
                  <input
                    type="text"
                    name="registerLastName"
                    placeholder="Văn A"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="registerEmail"
                  placeholder="bacsi@email.com"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Số điện thoại *</label>
                  <input
                    type="tel"
                    name="registerPhone"
                    placeholder="0912345678"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Mã bác sĩ *</label>
                  <input
                    type="text"
                    name="registerDoctorCode"
                    placeholder="BS12345"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Chuyên khoa *</label>
                <select name="registerSpecialty" required>
                  <option value="">Chọn chuyên khoa</option>
                  <option value="noi">Nội khoa</option>
                  <option value="ngoai">Ngoại khoa</option>
                  <option value="sanphukhoa">Sản phụ khoa</option>
                  <option value="nhi">Nhi khoa</option>
                  <option value="mat">Mắt</option>
                  <option value="taimuihong">Tai mũi họng</option>
                  <option value="ranghammat">Răng hàm mặt</option>
                  <option value="timach">Tim mạch</option>
                  <option value="thankinh">Thần kinh</option>
                  <option value="other">Khác</option>
                </select>
              </div>

              <div className="form-group">
                <label>Mật khẩu *</label>
                <div className="password-container">
                  <input
                    type={passwordVisible.register ? "text" : "password"}
                    name="registerPassword"
                    placeholder="Tối thiểu 8 ký tự"
                    required
                  />
                  <span
                    className="password-toggle"
                    onClick={() => togglePassword("register")}
                  >
                    {passwordVisible.register ? "🙈" : "👁️"}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label>Xác nhận mật khẩu *</label>
                <div className="password-container">
                  <input
                    type={passwordVisible.confirm ? "text" : "password"}
                    name="registerConfirmPassword"
                    placeholder="Nhập lại mật khẩu"
                    required
                  />
                  <span
                    className="password-toggle"
                    onClick={() => togglePassword("confirm")}
                  >
                    {passwordVisible.confirm ? "🙈" : "👁️"}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label className="remember-me">
                  <input type="checkbox" name="acceptTerms" />{" "}
                  <span>
                    Tôi đồng ý với <a href="#">Điều khoản sử dụng</a> và{" "}
                    <a href="#">Chính sách bảo mật</a>
                  </span>
                </label>
              </div>

              <button type="submit" className="login-button">
                Đăng ký
              </button>

              <div className="divider">hoặc</div>
              <div className="support-text">
                Đã có tài khoản?{" "}
                <span
                  className="support-link"
                  onClick={() => handleSwitch("login")}
                >
                  Đăng nhập ngay
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAuth;
