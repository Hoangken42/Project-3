const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {
  const { full_name, phone_number, gender, appointment_time, contact_method } = req.body;

  if (!full_name || !phone_number || !appointment_time) {
    return res.status(400).json({ message: "Thiếu thông tin cần thiết" });
  }

  const checkPatient = "SELECT patient_id FROM patients WHERE phone_number = ?";
  db.query(checkPatient, [phone_number], (err, result) => {
    if (err) return res.status(500).json({ message: "Lỗi server" });

    let patientId;

    if (result.length > 0) {
      patientId = result[0].patient_id;
      insertAppointment(patientId);
    } else {
      const insertPatient = "INSERT INTO patients (full_name, phone_number, gender) VALUES (?, ?, ?)";
      db.query(insertPatient, [full_name, phone_number, gender], (err, data) => {
        if (err) return res.status(500).json({ message: "Không thể thêm bệnh nhân" });
        patientId = data.insertId;
        insertAppointment(patientId);
      });
    }

    function insertAppointment(pid) {
      const sql = "INSERT INTO appointments (patient_id, appointment_time, contact_method) VALUES (?, ?, ?)";
      db.query(sql, [pid, appointment_time, contact_method], (err) => {
        if (err) return res.status(500).json({ message: "Không thể thêm lịch hẹn" });
        res.status(200).json({ message: "Đặt lịch thành công!" });
      });
    }
  });
});

router.get("/", (req, res) => {
  const sql = `
    SELECT p.full_name, p.phone_number, p.gender, 
           a.appointment_time, a.contact_method, a.status
    FROM appointments a
    JOIN patients p ON a.patient_id = p.patient_id
    ORDER BY a.appointment_time DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Lỗi khi truy vấn" });
    res.json(results);
  });
});

module.exports = router;
