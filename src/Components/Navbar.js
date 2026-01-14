import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCommentDots,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import "../Styles/Navbar.css";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { io } from "socket.io-client"; // Import Socket
import ChatWidget from './ChatWidget.js'; 

function Navbar() {
  const [showChat, setShowChat] = useState(false); // State hiển thị khung chat
  const [nav, setNav] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [socket, setSocket] = useState(null); // State lưu kết nối socket

  // --- 1. Khởi tạo Socket khi Navbar được load ---
  useEffect(() => {
    // Thay đổi URL này thành địa chỉ server backend của bạn
    const newSocket = io("http://localhost:5000"); 
    setSocket(newSocket);

    // Cleanup khi component bị hủy
    return () => newSocket.disconnect();
  }, []);

  const openNav = () => {
    setNav(!nav);
  };

  // --- 2. Xử lý khi bấm nút Live Chat ---
  const handleChatBtnClick = () => {
    // Logic cũ: Hiện thông báo High traffic (đã comment lại)
    /*
    if (!isButtonDisabled) {
      toast.info("Experiencing high traffic, Please wait a moment.", {
        position: toast.POSITION.TOP_CENTER,
        onOpen: () => setIsButtonDisabled(true),
        onClose: () => setIsButtonDisabled(false),
      });
    }
    */

    // Logic mới: Mở/Đóng khung chat và gửi tín hiệu socket
    setShowChat((prev) => !prev); // Đảo ngược trạng thái (Mở <-> Đóng)

    if (!showChat && socket) {
      // Nếu đang chuẩn bị mở chat, gửi tín hiệu tham gia phòng
      socket.emit("join_chat_room", { userId: "guest_user", date: new Date() });
      console.log("Đã mở chat và gửi tín hiệu socket");
    }
  };

  return (
    <div className="navbar-section">
      <h1 className="navbar-title">
        <Link to="/">
          Health Plus <span className="navbar-sign">+</span>
        </Link>
      </h1>

      {/* --- Desktop Menu --- */}
      <ul className="navbar-items">
        <li>
          <Link to="/" className="navbar-links">
            Trang chủ
          </Link>
        </li>
        <li>
          <a href="#services" className="navbar-links">
            Dịch vụ
          </a>
        </li>
        <li>
          <a href="#about" className="navbar-links">
            Mô tả
          </a>
        </li>
        <li>
          <a href="#reviews" className="navbar-links">
            Đánh giá
          </a>
        </li>
        <li>
          <a href="#doctors" className="navbar-links">
            Bác sĩ
          </a>
        </li>
        
        {/* Giữ nguyên mục Tra cứu thuốc */}
        <li>
          <Link to="/medicines" className="navbar-links">
            Tra cứu thuốc
          </Link>
        </li>
      </ul>

      {/* Nút Live Chat */}
      <button
        className="navbar-btn"
        type="button"
        disabled={isButtonDisabled}
        onClick={handleChatBtnClick}
      >
        <FontAwesomeIcon icon={faCommentDots} /> Live Chat
      </button>

      {/* --- Mobile Menu --- */}
      <div className={`mobile-navbar ${nav ? "open-nav" : ""}`}>
        <div onClick={openNav} className="mobile-navbar-close">
          <FontAwesomeIcon icon={faXmark} className="hamb-icon" />
        </div>

        <ul className="mobile-navbar-links">
          <li>
            <Link onClick={openNav} to="/">
              Trang chủ
            </Link>
          </li>
          <li>
            <a onClick={openNav} href="#services">
              Dịch vụ
            </a>
          </li>
          <li>
            <a onClick={openNav} href="#about">
              Mô tả
            </a>
          </li>
          <li>
            <a onClick={openNav} href="#reviews">
              Đánh giá
            </a>
          </li>
          <li>
            <a onClick={openNav} href="#doctors">
              Bác sĩ
            </a>
          </li>

          {/* Giữ nguyên mục Tra cứu thuốc cho Mobile */}
          <li>
            <Link onClick={openNav} to="/medicines">
              Tra cứu thuốc
            </Link>
          </li>

          <li>
            <a onClick={openNav} href="#contact">
              Liên hệ
            </a>
          </li>
        </ul>
      </div>

      {/* Hamburger Icon */}
      <div className="mobile-nav">
        <FontAwesomeIcon
          icon={faBars}
          onClick={openNav}
          className="hamb-icon"
        />
      </div>

      {/* --- 3. Hiển thị ChatWidget khi showChat = true --- */}
      {/* Truyền socket và hàm đóng chat vào props để ChatWidget sử dụng */}
      {showChat && (
        <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
             <ChatWidget socket={socket} onClose={() => setShowChat(false)} />
        </div>
      )}
    </div>
  );
}

export default Navbar;