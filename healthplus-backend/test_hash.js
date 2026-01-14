// healthplus-backend/test_hash.js (Không cần lưu file này, chỉ cần chạy trên Node.js)

const bcrypt = require('bcrypt');
// >>> THÔNG TIN 1: Mật khẩu bạn đang nhập vào ô Đăng nhập
const mat_khau_goc = 'ĐIỀN_MẬT_KHẨU_GỐC_CỦA_BẠN_VÀO_ĐÂY'; 

// >>> THÔNG TIN 2: Chuỗi Hash đã lưu trong cột passwordHash của MySQL
const hash_trong_db = 'ĐIỀN_CHUỖI_HASH_DÀI_TỪ_DB_VÀO_ĐÂY'; 

async function kiem_tra_hash() {
    try {
        console.log(`Đang kiểm tra: Mật khẩu "${mat_khau_goc}" so với Hash trong DB...`);
        const ket_qua = await bcrypt.compare(mat_khau_goc, hash_trong_db);
        
        console.log("--------------------------------------------------");
        if (ket_qua) {
            console.log("✅ KẾT QUẢ: Mật khẩu KHỚP! (Backend sẽ cho Đăng nhập)");
        } else {
            console.log("❌ KẾT QUẢ: Mật khẩu KHÔNG KHỚP! (Lỗi 401: Email/mật khẩu không đúng)");
            console.log("-> CẦN TẠO HASH MỚI VÀ CẬP NHẬT LẠI VÀO MySQL!");
        }
        console.log("--------------------------------------------------");

    } catch (error) {
        console.error("Lỗi khi kiểm tra hash:", error);
    }
}

kiem_tra_hash();