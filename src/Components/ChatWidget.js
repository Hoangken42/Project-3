import React, { useState, useEffect } from "react";
import "../Styles/ChatWidget.css"; 

function ChatWidget({ socket, onClose }) {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);

  const sendMessage = async () => {
    if (currentMessage !== "" && socket) {
      const messageData = {
        author: "Khách",
        message: currentMessage,
        time: new Date().toLocaleTimeString(),
      };

      // 1. Gửi tin nhắn lên server
      await socket.emit("send_message", messageData);

      // 2. Hiển thị tin nhắn của mình lên màn hình ngay lập tức
      setMessageList((list) => [...list, messageData]);

      // 3. Xóa ô nhập liệu
      setCurrentMessage("");
    }
  };

  useEffect(() => {
    // Chỉ lắng nghe khi socket tồn tại
    if (!socket) return;

    // Hàm xử lý khi nhận tin nhắn từ người khác (Server gửi về)
    const receiveMessageHandler = (data) => {
       // Chỉ nhận tin nhắn không phải do mình gửi (để tránh hiển thị 2 lần)
       // Hoặc nếu server của bạn dùng "broadcast" (gửi cho tất cả trừ người gửi) thì cứ nhận bình thường.
       setMessageList((list) => [...list, data]);
    };

    socket.on("receive_message", receiveMessageHandler);

    // Cleanup: gỡ sự kiện khi đóng chat để tránh nhận tin nhắn nhiều lần
    return () => {
      socket.off("receive_message", receiveMessageHandler);
    };
  }, [socket]); // Chạy lại nếu socket thay đổi

  return (
    <div className="chat-widget-container">
      <div className="chat-header">
        <span>💬 Hỗ trợ trực tuyến</span>
        <button onClick={onClose} className="close-btn">✕</button>
      </div>

      <div className="chat-body">
        {/* Render danh sách tin nhắn */}
        {messageList.map((msg, index) => (
          <div
            key={index}
            className={msg.author === "Khách" ? "message-guest" : "message-other"}
          >
            <div className="msg-content">
                <p>{msg.message}</p>
                <span className="msg-time">{msg.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="chat-footer">
        <input
          type="text"
          value={currentMessage}
          placeholder="Nhập tin nhắn..."
          className="chat-input"
          onChange={(e) => setCurrentMessage(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage} className="send-btn">
          ➤
        </button>
      </div>
    </div>
  );
}

export default ChatWidget;