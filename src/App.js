import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Legal from "./Pages/Legal";
import NotFound from "./Pages/NotFound";
import Appointment from "./Pages/Appointment";
import DoctorDashboard from "./Components/DoctorDashboard";
import LoginDoctor from "./Components/LoginDoctor";
import PrivateRoute from "./Components/PrivateRoute";
import MedicineList from "./Components/MedicineList"; 
import AdminChat from "./Components/AdminChat";

function App() {
  return (
    <div className="App">
      <Router basename="/Health-Plus">
        <Routes>
          {/* --- Các Route công khai (Ai cũng xem được) --- */}
          <Route path="/" element={<Home />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/login" element={<LoginDoctor />} />
          
          {/* Thêm Route cho trang danh sách thuốc vào đây */}
          <Route path="/medicines" element={<MedicineList />} />

          {/* ---------------------------------------------------- */}
          {/* --- ROUTE ĐƯỢC BẢO VỆ (Chỉ Bác sĩ mới xem được) --- */}
          <Route element={<PrivateRoute />}> 
            <Route path="/dashboard" element={<DoctorDashboard />} /> 
            {/* Nếu bạn muốn trang thuốc chỉ dành cho bác sĩ xem, hãy di chuyển dòng Route thuốc vào trong khu vực này */}
          </Route>
          {/* ---------------------------------------------------- */}

          <Route path="/admin-chat" element={<AdminChat />} />

          {/* Route lỗi 404 - Luôn để cuối cùng */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;