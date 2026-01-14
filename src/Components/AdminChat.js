import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import "../Styles/AdminChat.css"; // Nhớ import CSS

// Kết nối tới Server (Port 5000)
const socket = io.connect("http://localhost:5000");

function AdminChat() {
  // usersChats: Lưu trữ toàn bộ tin nhắn của các user khác nhau
  // Cấu trúc: { "socketID_1": [msg1, msg2], "socketID_2": [...] }
  const [usersChats, setUsersChats] = useState({});
  
  // selectedUser: ID của user mà Admin đang chat cùng
  const [selectedUser, setSelectedUser] = useState(null);
  
  const [adminMessage, setAdminMessage] = useState("");

  useEffect(() => {
    // 1. Báo cho server biết: "Tôi là Admin đây"
    socket.emit("join_admin_room");

    // 2. Lắng nghe tin nhắn từ Khách
    socket.on("receive_message_from_guest", (data) => {
      const senderId = data.senderId;

      setUsersChats((prevChats) => {
        // Lấy tin nhắn cũ của user này (nếu có), nếu chưa thì tạo mảng rỗng
        const currentMsgs = prevChats[senderId] || [];
        
        return {
          ...prevChats,
          [senderId]: [...currentMsgs, data], // Thêm tin nhắn mới vào mảng
        };
      });
    });

    return () => {
      socket.off("receive_message_from_guest");
    };
  }, []);

  // Hàm gửi tin nhắn trả lời
  const sendReply = async () => {
    if (adminMessage !== "" && selectedUser) {
      const replyData = {
        toSocketId: selectedUser, // Gửi tới đúng user này
        message: adminMessage,
        author: "Bác sĩ / Admin",
        time: new Date().toLocaleTimeString(),
      };

      // Gửi lên server
      await socket.emit("admin_reply", replyData);

      // Cập nhật giao diện Admin (hiển thị tin mình vừa gửi)
      setUsersChats((prevChats) => {
        const currentMsgs = prevChats[selectedUser] || [];
        return {
          ...prevChats,
          [selectedUser]: [...currentMsgs, replyData], // Thêm tin admin vào lịch sử
        };
      });

      setAdminMessage("");
    }
  };

  // Render danh sách người dùng bên trái
  const renderUserList = () => {
    return Object.keys(usersChats).map((userId) => (
      <div
        key={userId}
        className={`user-item ${selectedUser === userId ? "active" : ""}`}
        onClick={() => setSelectedUser(userId)}
      >
        <div className="user-id">Khách: {userId.substr(0, 5)}...</div>
      </div>
    ));
  };

  return (
    <div className="admin-chat-container">
      {/* Cột trái: Danh sách User */}
      <div className="sidebar">
        <h3>Danh sách chờ</h3>
        {Object.keys(usersChats).length === 0 ? (
          <p style={{ textAlign: "center", padding: "10px" }}>Chưa có tin nhắn</p>
        ) : (
          renderUserList()
        )}
      </div>

      {/* Cột phải: Khung Chat */}
      <div className="chat-area">
        {selectedUser ? (
          <>
            <div className="chat-header-admin">
              Đang chat với: {selectedUser}
            </div>

            <div className="messages-box">
              {usersChats[selectedUser]?.map((msg, index) => (
                <div
                  key={index}
                  className={`message-bubble ${
                    msg.author === "Khách" ? "from-guest" : "from-admin"
                  }`}
                >
                  <div>{msg.message}</div>
                  <span className="time-stamp">{msg.time}</span>
                </div>
              ))}
            </div>

            <div className="input-area">
              <input
                type="text"
                value={adminMessage}
                placeholder="Nhập câu trả lời..."
                onChange={(e) => setAdminMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendReply()}
              />
              <button onClick={sendReply}>Gửi</button>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            Hãy chọn một khách hàng để bắt đầu chat
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminChat;