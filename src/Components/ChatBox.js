import React, { useState } from "react";
import emailjs from "emailjs-com";
import "../Styles/ChatBox.css";

const ChatBox = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "service_5psqthl",
        "template_ve3qnke",
        formData,
        "zx3Cm8Mul6z7w2bPC"
      )
      .then(
        () => {
          setSent(true);
          setTimeout(() => {
            setSent(false);
            onClose();
          }, 2000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          alert("Gửi thất bại, thử lại sau!");
        }
      );
  };

  return (
    <div className="chatbox-container">
      <div className="chatbox">
        <div className="chatbox-header">
          <span>💬 Live Chat</span>
          <button onClick={onClose}>×</button>
        </div>

        {!sent ? (
          <form onSubmit={handleSubmit} className="chatbox-form">
            <input
              type="text"
              name="name"
              placeholder="Tên của bạn"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email của bạn"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Nhập tin nhắn..."
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit">Gửi</button>
          </form>
        ) : (
          <p className="chatbox-success">✅ Tin nhắn đã được gửi!</p>
        )}
      </div>
    </div>
  );
};

export default ChatBox;
