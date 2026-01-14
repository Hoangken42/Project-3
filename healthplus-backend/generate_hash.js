// healthplus-backend/generate_hash.js

const bcrypt = require('bcrypt');
const passwordToHash = '123456'; // <<< ĐỔI THÀNH MẬT KHẨU BẠN MUỐN DÙNG ĐỂ ĐĂNG NHẬP

async function generateHash() {
    try {
        // Tăng độ phức tạp (salt rounds) lên 10
        const salt = await bcrypt.genSalt(10); 
        // Tạo chuỗi Hash
        const hash = await bcrypt.hash(passwordToHash, salt); 
        
        console.log("-------------------------------------------------------------------");
        console.log(`✅ Mật khẩu gốc bạn đã chọn là: ${passwordToHash}`);
        console.log(`📋 CHUỖI HASH CẦN CHÈN VÀO CỘT 'passwordHash' CỦA BẢNG 'doctors' LÀ:`);
        console.log(`\n${hash}\n`);
        console.log("-------------------------------------------------------------------");
        console.log("Sử dụng email: test@healthplus.com và mật khẩu gốc để đăng nhập.");
    } catch (error) {
        console.error("Lỗi khi tạo hash:", error);
    }
}

generateHash();