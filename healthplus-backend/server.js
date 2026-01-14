// healthplus-backend/server.js

require("dotenv").config();
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const cors = require("cors");
const { query } = require("./db");

const app = express();

// --- 1. CẤU HÌNH SERVER VÀ SOCKET.IO ---
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

// --- 2. MIDDLEWARE ---
app.use(express.json());

const corsOptions = {
  origin: 'http://localhost:3000',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
  optionsSuccessStatus: 204
};
app.use(cors(corsOptions));

// Biến môi trường
const JWT_SECRET = process.env.JWT_SECRET || "a_long_complex_secret_key";
const PORT = process.env.PORT || 5000;

// =======================================================
// --- 3. LOGIC CHAT (ĐÃ TỐI ƯU HÓA) ---
// =======================================================

io.on("connection", (socket) => {
  // Lấy ID của người kết nối (Mỗi lần F5 sẽ có ID mới)
  const userId = socket.id;
  console.log(`User kết nối: ${userId}`);

  // 1. Nếu là Admin đăng nhập vào chat, Admin cần tham gia "admin_room"
  // (Ở Frontend Admin, bạn sẽ emit sự kiện này khi vào trang quản lý chat)
  socket.on("join_admin_room", () => {
      socket.join("admin_room");
      console.log(`Admin đã tham gia phòng quản lý (${userId})`);
  });

  // 2. Xử lý khi KHÁCH HÀNG gửi tin nhắn
  socket.on("send_message", (data) => {
    // Đóng gói tin nhắn kèm ID của người gửi (để Admin biết ai gửi)
    const messageToAdmin = {
        ...data,
        senderId: userId, // ID của khách
        isGuest: true
    };

    console.log(`Tin nhắn từ khách ${userId}:`, data.message);

    // CHỈ gửi tin nhắn này đến phòng Admin (Khách khác không xem được)
    io.to("admin_room").emit("receive_message_from_guest", messageToAdmin);
    
    // (Tùy chọn) Gửi lại cho chính người gửi để hiện lên màn hình của họ (nếu Frontend chưa tự xử lý)
    // socket.emit("receive_message", data); 
  });

  // 3. Xử lý khi ADMIN trả lời lại cho một khách cụ thể
  socket.on("admin_reply", (data) => {
      // data cần có: { toSocketId, message, author, time }
      const { toSocketId, message, author, time } = data;

      console.log(`Admin trả lời khách ${toSocketId}: ${message}`);

      // Gửi tin nhắn riêng tới đúng ID của khách hàng đó
      io.to(toSocketId).emit("receive_message", {
          author: author || "Bác sĩ / Admin",
          message: message,
          time: time
      });
  });

  socket.on("disconnect", () => {
    console.log("User đã thoát:", socket.id);
  });
});

// =======================================================
// --- 4. MIDDLEWARE BẢO VỆ ROUTE (GIỮ NGUYÊN) ---
// =======================================================
const protect = (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, JWT_SECRET);
      req.doctor = decoded;
      next();
    } catch (error) {
      return res
        .status(401)
        .json({ success: false, message: "Token không hợp lệ." });
    }
  } else {
    return res.status(401).json({ success: false, message: "Không có Token." });
  }
};

// --- 5. ENDPOINT ĐĂNG NHẬP (GIỮ NGUYÊN) ---
app.post("/api/doctor/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const doctors = await query(
      "SELECT id, email, passwordHash, firstName, lastName FROM doctors WHERE email = ?",
      [email]
    );
    const doctor = doctors[0];

    if (!doctor) {
      return res
        .status(401)
        .json({ success: false, message: "Email hoặc mật khẩu không đúng." });
    }

    const isMatch = await bcrypt.compare(password, doctor.passwordHash);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Email hoặc mật khẩu không đúng." });
    }

    const token = jwt.sign({ id: doctor.id, email: doctor.email }, JWT_SECRET, {
      expiresIn: "1h",
    });

    const fullName = `${doctor.firstName} ${doctor.lastName}`;

    res.json({
      success: true,
      token,
      name: fullName,
    });
  } catch (error) {
    console.error("Lỗi đăng nhập:", error);
    res.status(500).json({ success: false, message: "Lỗi máy chủ." });
  }
});

// --- 6. ENDPOINT DASHBOARD (GIỮ NGUYÊN) ---
app.get("/api/doctor/dashboard/appointments", protect, async (req, res) => {
  const doctorId = req.doctor.id;

  try {
    const appointments = await query(
      `
            SELECT p.name AS patientName, p.phone, p.gender, a.appointmentTime 
            FROM appointments a
            JOIN patients p ON a.patientId = p.id
            WHERE a.doctorId = ?
        `,
      [doctorId]
    );

    res.json({ success: true, data: appointments });
  } catch (error) {
    console.error("Lỗi lấy dữ liệu Dashboard:", error);
    res
      .status(500)
      .json({ success: false, message: "Lỗi máy chủ khi lấy dữ liệu." });
  }
});

// --- 7. CHẠY SERVER ---
server.listen(PORT, () => console.log(`Server chạy trên cổng ${PORT}`));