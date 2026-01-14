import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faTrash } from "@fortawesome/free-solid-svg-icons"; // Import icon giỏ hàng
import "../Styles/MedicineList.css";

// Import hình ảnh từ Assets
import panadolImg from "../Assets/panadol.png";
import berberinImg from "../Assets/berberin.png";
import vitaminCImg from "../Assets/vitaminC.png";
import efferalganImg from "../Assets/efferalgan.png";
import omega3Img from "../Assets/omega3.png";
import smectaImg from "../Assets/smecta.png";
import boganicImg from "../Assets/boganic.png";
import traphacoImg from "../Assets/traphaco.png";
import logoImg from "../Assets/H+.png";

// 1. Dữ liệu mẫu
const medicinesData = [
  {
    id: 1,
    name: "Panadol Extra",
    category: "Giảm đau",
    price: "150.000đ",
    image: panadolImg,
    description:
      "Panadol Extra chứa Paracetamol và Caffeine giúp giảm đau hạ sốt hiệu quả, giúp tỉnh táo hơn.",
    usage: "Người lớn: 1-2 viên mỗi 4-6 giờ. Không quá 8 viên/ngày.",
    note: "Không dùng chung với các thuốc khác chứa Paracetamol.",
  },
  {
    id: 2,
    name: "Berberin",
    category: "Tiêu hóa",
    price: "25.000đ",
    image: berberinImg,
    description:
      "Thuốc thảo dược điều trị tiêu chảy, kiết lỵ, viêm đại tràng do amip.",
    usage: "Uống 12-15 viên/lần, ngày 2 lần (tùy hàm lượng).",
    note: "Phụ nữ có thai cần thận trọng và hỏi ý kiến bác sĩ.",
  },
  {
    id: 3,
    name: "Vitamin C 500mg",
    category: "Vitamin",
    price: "60.000đ",
    image: vitaminCImg,
    description:
      "Bổ sung Vitamin C giúp tăng cường sức đề kháng, hỗ trợ phục hồi sức khỏe.",
    usage: "Uống 1 viên mỗi ngày sau bữa ăn sáng.",
    note: "Không nên uống vào buổi tối vì có thể gây khó ngủ.",
  },
  {
    id: 4,
    name: "Efferalgan 500mg",
    category: "Giảm đau",
    price: "80.000đ",
    image: efferalganImg,
    description:
      "Viên sủi giảm đau, hạ sốt nhanh chóng. Dễ uống, tác dụng nhanh.",
    usage: "Hòa tan 1 viên vào cốc nước. Cách nhau ít nhất 4 giờ.",
    note: "Thận trọng với người suy gan, suy thận.",
  },
  {
    id: 5,
    name: "Dầu cá Omega 3",
    category: "Vitamin",
    price: "300.000đ",
    image: omega3Img,
    description: "Cung cấp EPA và DHA tốt cho tim mạch, mắt và não bộ.",
    usage: "Người lớn uống 1-2 viên/ngày trong bữa ăn.",
    note: "Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp.",
  },
  {
    id: 6,
    name: "Smecta",
    category: "Tiêu hóa",
    price: "45.000đ",
    image: smectaImg,
    description:
      "Thuốc bột pha hỗn dịch uống, điều trị tiêu chảy cấp và mãn tính.",
    usage: "Pha với nước. Người lớn: trung bình 3 gói/ngày.",
    note: "Nên uống sau bữa ăn đối với viêm thực quản.",
  },
  {
    id: 7,
    name: "Boganic",
    category: "Thuốc bổ",
    price: "120.000đ",
    image: boganicImg,
    description:
      "Chứa nhiều hoạt chất có tác dụng thanh nhiệt, giải độc, nhuận gan, lợi tiểu. Có chứa Pharbitin có tác dụng nhuận tràng, giúp ăn uống ngon miệng và tiêu hóa tốt hơn.",
    usage:
      "Với người lớn nên uống 3 lần mỗi ngày, mỗi lần từ 1-2 viên. Với trẻ nhỏ trên 8 tuổi, uống ngày 2-3 lần, mỗi lần chỉ dùng 1 viên.",
    note: "Nên uống sau bữa ăn đối với viêm thực quản.",
  },
  {
    id: 8,
    name: "Traphaco",
    category: "Thuốc bổ",
    price: "100.000đ",
    image: traphacoImg,
    description:
      "có tác dụng bổ khí huyết, phòng và điều trị các bệnh suy giảm trí nhớ, căng thẳng thần kinh, đau đầu, hoa mắt, chóng mặt, mất ngủ.",
    usage:
      "Người lớn: uống 2 - 3 viên/lần x 2 - 3 lần/ngày. Trẻ em: uống 1 viên/lần x 2 - 3 lần/ngày.",
    note: "Nên uống sau bữa ăn đối với viêm thực quản.",
  },
];

const MedicineList = () => {
  const [filterCategory, setFilterCategory] = useState("Tất cả");
  const [searchTerm, setSearchTerm] = useState("");

  // State quản lý Popup chi tiết
  const [selectedMedicine, setSelectedMedicine] = useState(null);

  // --- STATE QUẢN LÝ GIỎ HÀNG ---
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Danh sách danh mục
  const categories = ["Tất cả", "Giảm đau", "Tiêu hóa", "Vitamin", "Thuốc bổ"];

  // --- CÁC HÀM XỬ LÝ LOGIC GIỎ HÀNG ---

  // 1. Hàm chuyển đổi giá từ chuỗi '150.000đ' sang số 150000 để tính toán
  const parsePrice = (priceString) => {
    return parseInt(priceString.replace(/\./g, "").replace("đ", ""));
  };

  // 2. Thêm vào giỏ hàng
  const addToCart = (product) => {
    const existItem = cart.find((x) => x.id === product.id);
    if (existItem) {
      // Nếu đã có thì tăng số lượng
      setCart(
        cart.map((x) =>
          x.id === product.id ? { ...existItem, qty: existItem.qty + 1 } : x
        )
      );
    } else {
      // Nếu chưa có thì thêm mới
      setCart([...cart, { ...product, qty: 1 }]);
    }
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  // 3. Tăng/Giảm số lượng
  const updateQty = (id, amount) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        return { ...item, qty: Math.max(1, item.qty + amount) }; // Không giảm dưới 1
      }
      return item;
    });
    setCart(updatedCart);
  };

  // 4. Xóa khỏi giỏ
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // 5. Tính tổng tiền
  const totalPrice = cart.reduce((total, item) => {
    return total + parsePrice(item.price) * item.qty;
  }, 0);

  // Logic lọc dữ liệu
  const filteredMedicines = medicinesData.filter((item) => {
    const matchCategory =
      filterCategory === "Tất cả" || item.category === filterCategory;
    const matchSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="medicine-container">
      {/* --- ICON GIỎ HÀNG NỔI --- */}
      <div className="cart-floating-button" onClick={() => setIsCartOpen(true)}>
        <div className="cart-icon-wrapper">
          <FontAwesomeIcon icon={faCartShopping} />
          <span className="cart-count-badge">{cart.length}</span>
        </div>
        <div className="cart-text-wrapper">
          <span className="cart-label">Giỏ hàng</span>
          {/* Hiển thị luôn tổng tiền bên ngoài cho khách dễ thấy */}
          <span className="cart-subtotal">
            {totalPrice.toLocaleString("vi-VN")}đ
          </span>
        </div>
      </div>
      {/* --- PHẦN TIÊU ĐỀ (ĐÃ ĐƯỢC SỬA ĐỂ THÊM LOGO) --- */}
      <div className="header-section">
        {/* Thẻ hình ảnh Logo */}
        <img src={logoImg} alt="Health Plus Logo" className="header-logo" />
        
        {/* Tiêu đề và Mô tả cũ */}
        <h2>Tra cứu thuốc & Dược phẩm</h2>
        <p>Thông tin chính xác - Tin cậy - Nhanh chóng</p>
      </div>
      {/* Phần điều khiển */}
      <div className="controls">
        <input
          type="text"
          placeholder="Tìm tên thuốc..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`tab-btn ${filterCategory === cat ? "active" : ""}`}
              onClick={() => setFilterCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Phần hiển thị danh sách thuốc */}
      <div className="medicine-grid">
        {filteredMedicines.length > 0 ? (
          filteredMedicines.map((med) => (
            <div key={med.id} className="medicine-card">
              <div className="card-img">
                <img src={med.image} alt={med.name} />
                <span className="category-tag">{med.category}</span>
              </div>
              <div className="card-info">
                <h3>{med.name}</h3>
                <p className="price">{med.price}</p>

                {/* --- KHU VỰC NÚT BẤM (Đã sửa lại có 2 nút) --- */}
                <div className="card-buttons">
                  <button
                    className="detail-btn"
                    onClick={() => setSelectedMedicine(med)}
                  >
                    Xem chi tiết
                  </button>
                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(med)}
                  >
                    + Giỏ
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="no-result">Không tìm thấy thuốc nào phù hợp.</p>
        )}
      </div>

      {/* --- POPUP CHI TIẾT THUỐC (Modal) --- */}
      {selectedMedicine && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedMedicine(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="close-btn"
              onClick={() => setSelectedMedicine(null)}
            >
              &times;
            </button>
            <div className="modal-body">
              <div className="modal-img">
                <img src={selectedMedicine.image} alt={selectedMedicine.name} />
              </div>
              <div className="modal-info">
                <h2>{selectedMedicine.name}</h2>
                <span className="modal-category">
                  {selectedMedicine.category}
                </span>
                <p className="modal-price">{selectedMedicine.price}</p>
                <div className="modal-desc">
                  <h4>Công dụng:</h4>
                  <p>{selectedMedicine.description}</p>
                  <h4>Liều dùng:</h4>
                  <p>{selectedMedicine.usage}</p>
                  <h4>Lưu ý:</h4>
                  <p className="note-text">{selectedMedicine.note}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- POPUP GIỎ HÀNG (MỚI THÊM) --- */}
      {isCartOpen && (
        <div className="modal-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Giỏ hàng của bạn</h2>
              <button
                className="close-btn"
                onClick={() => setIsCartOpen(false)}
              >
                &times;
              </button>
            </div>

            <div className="cart-items">
              {cart.length === 0 ? (
                <p className="empty-cart">Giỏ hàng đang trống.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item-info">
                      <h4>{item.name}</h4>
                      <p>{item.price}</p>
                    </div>
                    <div className="cart-qty">
                      <button onClick={() => updateQty(item.id, -1)}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)}>+</button>
                    </div>
                    <button
                      className="delete-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="cart-footer">
              <div className="total-row">
                <span>Tổng cộng:</span>
                <span className="total-price">
                  {totalPrice.toLocaleString("vi-VN")}đ
                </span>
              </div>
              <button className="checkout-btn">Thanh toán ngay</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicineList;
