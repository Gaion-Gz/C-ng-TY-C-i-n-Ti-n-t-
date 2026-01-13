// DỮ LIỆU ĐẠI LÝ CHÍNH HÃNG (Cập nhật đầy đủ toàn quốc - Phiên bản mới nhất)
const agentsData = [
    // --- MIỀN BẮC ---
    { city: "hanoi", name: "CÔNG TY THIÊN HÒA AN", address: "194 Trường Chinh - F Khương Thượng - Q. Đống Đa - Hà Nội", phone: "024 - 35637402" },
    { city: "hanoi", name: "CÔNG TY CỔ PHẦN CÔNG NGHIỆP NTK TOÀN CẦU", address: "Số 6, Dãy A2, Tập Thể Nhà Máy Pin, Thị Trấn Văn Điển - H.Thanh Trì TP. HÀ NỘI", phone: "024 - 66813883 - Hotline: 0919615588" },
    { city: "hanoi", name: "CTY TM SƠN LỆ", address: "09 Yên Bái 2 - Quận Hai Bà Trưng - Hà Nội", phone: "024 - 38212179" },

    { city: "haiduong", name: "CH - LIÊN DỰ", address: "34 Thống Nhất - TP Hải Dương", phone: "0220 - 3854460" },
    { city: "haiduong", name: "CH - THANH THỌ", address: "69 Trần Phú - F. Trần Phú - TP Hải Dương", phone: "0220 - 3859702" },

    { city: "haiphong", name: "CTY BỐN PHÒNG", address: "09 Nguyễn Thái Học - Quận Hồng Bàng - TP Hải Phòng", phone: "0225 - 3838605" },
    { city: "haiphong", name: "CH THÁI OANH", address: "1 Đ Phạm Hồng Thái - Quận Hồng Bàng - TP Hải Phòng", phone: "0225 - 3838136" },
    { city: "haiphong", name: "CTY - TNHH THIẾT BỊ HỒNG AN", address: "4 Nam Cầu Bính - Sở Dầu - Quận Hồng Bàng - TP Hải Phòng", phone: "0225 - 824725" },

    { city: "namdinh", name: "TT ĐIỆN MÁY HƯƠNG VINH", address: "85 Lê Hồng Phong - TP Nam Định", phone: "0228 - 3846583" },
    { city: "namdinh", name: "CH - NGỌC LẬP", address: "95 Thành Chung - TP Nam Định", phone: "0228 - 3846152" },

    { city: "ninhbinh", name: "CH - TÂN HẠNH", address: "93 Vân Giang - TP Ninh Bình", phone: "0229 - 3873082" },
    { city: "ninhbinh", name: "CH TRUNG HƯỜNG", address: "201 Lê Đại Hành - TP Ninh Bình", phone: "0229 - 3871924" },
    { city: "ninhbinh", name: "CTY - TNHH DŨNG HIỀN", address: "87 Phố 8 Vân Giang - TP Ninh Bình", phone: "0229 - 3874182" },

    { city: "thaibinh", name: "CTY THANH LOAN", address: "115 Nguyễn T.M.Khai - F. Bồ Xuyên - TP Thái Bình", phone: "0227 - 3 833233" },
    { city: "thaibinh", name: "CH TUẤN HOA", address: "08 Nguyễn T.M.Khai - F Bồ Xuyên - TP Thái Bình", phone: "0227 - 3834589" },

    // --- MIỀN TRUNG ---
    { city: "thanhhoa", name: "CH ĐIỆN MÁY QUANG HIỀN", address: "79 Trần Phú - Thanh Hóa", phone: "0237 - 3854623" },
    { city: "thanhhoa", name: "CH - HÓA TÌNH", address: "184 Trần Phú - TP Thanh Hóa", phone: "0237 - 3728493" },

    { city: "nghean", name: "CTY ĐIỆN MÁY MINH HIỀN", address: "98 Khối 2 Hồng Sơn - TP Vinh - Nghệ An", phone: "0238 - 3847260" },

    { city: "quangbinh", name: "CTY CƯỜNG HUỆ", address: "314 Trần H. Đạo - Đồng Hới - Quảng Bình", phone: "0232 - 3825616" },

    { city: "quangngai", name: "CH SONG THÀNH", address: "235 Quang Trung - P. Lê Hồng Phong TP Quảng Ngãi", phone: "0255 - 3822923" },

    { city: "tuyhoa", name: "CH CHÍN HƯƠNG", address: "141 Lê Lợi - TP Tuy Hòa", phone: "0257 - 3824182" },

    { city: "nhatrang", name: "CH TÂN QUỲNH", address: "31B Đường 2/4 - TP Nha Trang", phone: "0258 - 3827793" },
    { city: "nhatrang", name: "DNTN ÚT VÂN", address: "68 Sinh Trung - TP Nha Trang", phone: "0258 - 3813029" },
    { city: "nhatrang", name: "DNTN TIẾN LINH", address: "42 và 19 Sinh Trung - TP Nha Trang", phone: "0258 - 3821755" },
    { city: "nhatrang", name: "CTY TÂN VĨNH PHÚC", address: "78B Sinh Trung - P Vạn Thạnh - TP Nha Trang", phone: "0258 - 3826373" },
    { city: "nhatrang", name: "CH HUY MY", address: "175 Đường 2/4 - TP Nha Trang", phone: "0258 - 3810795" },

    { city: "phanthiet", name: "CH - VĨNH NGHĨA", address: "29 và 31 Ng. Thái Học - TP Phan Thiết", phone: "0252 - 3818074" },
    { city: "phanthiet", name: "CH - VĨNH LỘC", address: "7 và 9 Ng. Thái Học - TP Phan Thiết", phone: "0252 - 3818720" },

    // --- TÂY NGUYÊN ---
    { city: "buonmethuot", name: "CH - THANH", address: "53 Đường Ngô Quyền - TP Ban Mê Thuột", phone: "0262 - 3851650" },
    { city: "buonmethuot", name: "CH MINH TRÍ", address: "98 Phan Bội Châu - TP Ban Mê Thuột", phone: "0262 - 3853706" },
    { city: "buonmethuot", name: "CH CHỊ VY", address: "148 Hoàng Diệu - TP Ban Mê Thuột", phone: "0262 - 3853820" },

    { city: "lamdong", name: "CH - ANH DŨNG", address: "Số 22 Hải Thượng Lãn Ông - Đức Trọng", phone: "0263 - 3842126" },
    { city: "lamdong", name: "CH - VĂN BÌNH", address: "Quầy số 4 - KCC - Hai B. Trưng - Lâm Đồng", phone: "0263 - 3645810" },

    { city: "baoloc", name: "CH - MINH ĐỨC", address: "473 Đường Trần Phú - Phường Lộc Sơn - TP Bảo Lộc", phone: "0263 - 3726208" },

    // --- MIỀN NAM ---
    { city: "tphcm", name: "CH - VINH KÝ", address: "15A Đường Tạ Uyên - F 15 - Quận 5 - TPHCM", phone: "028 - 38552032" },
    { city: "tphcm", name: "CH - 52 TẠ UYÊN CHÚ HẢI", address: "52 Đường Tạ Uyên - F15 - Quận 5 - TPHCM", phone: "028 - 39555170" },
    { city: "tphcm", name: "CH - CƠ KHÍ VĨNH PHÁT", address: "17 Đường Tạ Uyên - F15 - Quận 5 - TPHCM", phone: "028 - 39550828" },
    { city: "tphcm", name: "CH - THIÊN SANH", address: "74 Đường Tạ Uyên - F15 - Quận 5 - TPHCM", phone: "028 - 39555175" },
    { city: "tphcm", name: "CH - VĨNH CƯỜNG", address: "51 Đường Tạ Uyên - F15 - Q5 - TPHCM", phone: "028 - 39552713" },
    { city: "tphcm", name: "CH - LIÊN PHÁT", address: "49 Đường Tạ Uyên - F15 - Quận 5 - TPHCM", phone: "028 - 39550131" },
    { city: "tphcm", name: "CH - MINH PHƯƠNG", address: "56 Đường Trịnh Hoài Đức - F13 - Quận 5 - TPHCM", phone: "028 - 385941578" },
    { city: "tphcm", name: "CH - XUYÊN SƠN", address: "675 Đường Lý Thường Kiệt - F11 - Quận T. Bình - TPHCM", phone: "028 - 38643873" },
    { city: "tphcm", name: "CH- THÀNH QUÂN", address: "723 Đường Lý Thường Kiệt - F11 - Quận T. Bình - TPHCM", phone: "028 - 38658348" },
    { city: "tphcm", name: "CH - QUÝ CHÂU", address: "40 Đường Lý Thường Kiệt - F11 - Quận T.Bình - TPHCM", phone: "028 - 39710598" },
    { city: "tphcm", name: "CH - TRƯỜNG AN", address: "647 Lý Thường Kiệt - F11 - Quận T.Bình - TPHCM", phone: "028 - 386524690" },
    { city: "tphcm", name: "CTY-THIÊN HOÀ AN", address: "284 Quốc lộ 1A - Phường Bình Hưng Hoà B - Quận Bình Tân - TPHCM", phone: "028 - 62603361" },
    { city: "tphcm", name: "CTY-THIÊN HOÀ AN (CN)", address: "74 Võ Thành Trang - Phường 11 - Quận Tân Bình - TPHCM", phone: "028 - 39714959" },
    { city: "tphcm", name: "CH - VŨ LỘC", address: "118 Đường YESIN - F. Ng Thái Bình - Q1 - TPHCM", phone: "028 - 39141127" },
    { city: "tphcm", name: "CH - 59 YESIN", address: "59 YESIN - F . Cầu Ông Lãnh - Q1 - TPHCM", phone: "028 - 38216836" },
    { city: "tphcm", name: "CTY TNHH TMSX NHẬT TÂN TẠO", address: "424 Đường Nguyễn Oanh - F6 - Q. Gò Vấp - TPHCM", phone: "028 - 38953177" },

    { city: "dongxoai", name: "CH - DŨNG SỸ", address: "990 992 Phú Riềng - TX Đồng Xoài - BP", phone: "0271 - 3881266" },

    { city: "tayninh", name: "CH TIẾN THÀNH", address: "Khu Phố 1 - Thị trấn Hòa Thành - TP Tây Ninh", phone: "0276 - 3842498" },
    { city: "tayninh", name: "CH - ANH HUYNH", address: "CH Điện Cơ Lê Thành - B35/5 - TP Tây Ninh", phone: "0276 - 3844487" },

    { city: "honai", name: "CH - TIẾN PHÁT", address: "13/7 Khu Phố 5A - Hố Nai", phone: "0251 - 3880748" },
    { city: "honai", name: "CH - NGỌC HOÀNG", address: "12C/7 KP5 - Tân Biên - Hố Nai", phone: "0251 - 881650" },

    { city: "vungtau", name: "CTY - THIÊN DO", address: "349 Đường Trương Công Định - Vũng Tàu", phone: "0254 - 3532181" },
    { city: "vungtau", name: "CH - HUỲNH CHÍNH", address: "350 Đường Lê Hồng Phong - TP Vũng Tàu", phone: "064 - 3532181" },

    { city: "baria", name: "CH - ÁNH DƯƠNG", address: "32 Đường Bạch Đằng - Bà Rịa - TP Vũng Tàu", phone: "0254 - 3825468" },
    { city: "baria", name: "ANH HUỲNH", address: "99 Bạch Đằng - Bà Rịa", phone: "0254 - 3827787" },

    { city: "mytho", name: "CH - ANH HẢI", address: "6A Đường Lý Công Quận - TP Mỹ Tho", phone: "0273 - 3879686" },
    { city: "mytho", name: "CH - CHÍ THÀNH", address: "Số 6 Đường Lý Công Uẩn - TP Mỹ Tho", phone: "0273 - 3882139" },

    { city: "vinhlong", name: "CH - THANH PHONG", address: "QL1 A, 54 Đinh Tiên Hoàng, P 8, TP Vĩnh Long", phone: "0270 - 2460317" },
    { city: "vinhlong", name: "CH-THANH TOÀN", address: "64A Trinh Nữ Vương, P1, TP Vĩnh Long", phone: "0270 - 3836452" },

    { city: "travinh", name: "CH - TÂN .TH. PHÁT", address: "65 Đường Võ Thị Sáu - TP Trà Vinh", phone: "0294 - 3856801" },
    { city: "travinh", name: "CH - THOẠI. PHÁT", address: "71 Đường Trần Quốc Tuấn - TP Trà Vinh", phone: "0294 - 3856067" },

    { city: "cantho", name: "CH- LÂM QUỐC TRUNG", address: "71 Đường Ngô Đức Kế - TP Cần Thơ", phone: "0293 - 3825259" },
    { city: "cantho", name: "CH - THÀNH SƠN", address: "117 Đường Châu Văn Liêm - TP Cần Thơ", phone: "0292 - 3815512" },
    { city: "cantho", name: "CH - THANH HOÀNG", address: "87 Đường Phan Đình Phùng - TP Cần Thơ", phone: "0292 - 3815843" },

    { city: "soctrang", name: "CH- TRẦN LIÊN HƯNG (CN1)", address: "124 Đồng khởi - P4, TP Sóc Trăng", phone: "0299 3821436" },
    { city: "soctrang", name: "CH- TRẦN LIÊN HƯNG (CN2)", address: "95-97 Đường 3/2 P1 . TP Sóc Trăng", phone: "0299 3600996" },

    { city: "baclieu", name: "CH - PHƯỚC HƯNG", address: "44 Đường Phan Ngọc Hiển - TP Bạc Liêu", phone: "0291 - 3822795" },
    { city: "baclieu", name: "CH - VĨNH KHIÊM", address: "16 A Đường Phan Ngọc Hiển - TP Bạc Liêu", phone: "0291 - 3821134" },

    { city: "camau", name: "CH- TRƯƠNG THẮNG HIỆP", address: "103 Đường Lê Lợi - TP Cà Mau", phone: "0290 - 3831852" },
    { city: "camau", name: "CH - TẬP THÀNH NGỌC MINH", address: "11 Đường Lý Bôn - TP Cà Mau", phone: "0290 - 3832033" },
    { city: "camau", name: "CH - TẬP THÀNH 1 ANH NGHĨA", address: "113 Đường Lê Lợi - TP Cà Mau", phone: "0290 - 3812088" },
    { city: "camau", name: "CTY- TRIỀU THÂM", address: "Số 223 Đường Lê Lợi - TP Cà Mau", phone: "0290 - 3831008" },
    { city: "camau", name: "CH - VĨNH TÍN", address: "Số 6 Đường Lý Bôn - TP Cà Mau", phone: "0290 - 3831111" },

    { city: "rachgia", name: "CH - PHÚ TÀI", address: "31 Đường Trần Phú - TP Rạch Giá", phone: "0297 - 3863213" },
    { city: "rachgia", name: "CH - DŨ PHÁT", address: "269 Đường Nguyễn Bỉnh Khiêm - TP Rạch Giá", phone: "0297 - 3867639" },

    { city: "longxuyen", name: "CH - LÊ THANH", address: "247A Đường Trần Hưng Đạo - TP Long Xuyên", phone: "0296 - 3843241" },
    { city: "longxuyen", name: "CH - ANH ĐẤU", address: "26 Đường Nguyễn Chiểu - TP Long Xuyên", phone: "0296 - 3845735" },
    { city: "longxuyen", name: "CH - NGÔ ÂN", address: "16 B Đường Nguyễn Trãi - TP Long Xuyên", phone: "0296 - 3844941" },
    { city: "longxuyen", name: "CH - QUỐC CƯỜNG", address: "8/10 Đường Nguyễn Trãi - TP Long Xuyên", phone: "0296 - 841396" },

    { city: "chaudoc", name: "CỬA HÀNG THUẬN LỢI (THÀNH CỐI)", address: "29-31 Sương Nguyệt Ánh - TP. Châu Đốc - An Giang", phone: "0296.3866762" },
    { city: "chaudoc", name: "CH - VẠN TƯỜNG CHỊ TƯỜNG", address: "09 Sương Nguyệt Ánh - P Châu Phú A - TP Châu Đốc", phone: "0296 - 3868637" },

    { city: "tinhbien", name: "CH - NGỌC TÙNG", address: "TỊNH BIÊN", phone: "0296 - 3866762" }
];

// HÀM XỬ LÝ TÌM KIẾM
function searchAgent() {
    const citySelect = document.getElementById("citySelect");
    const resultContainer = document.getElementById("agentResults");
    const selectedCity = citySelect.value;

    resultContainer.innerHTML = "";

    if (selectedCity === "") {
        resultContainer.innerHTML = '<div class="no-result"><i class="fas fa-info-circle"></i> Vui lòng chọn Tỉnh/Thành phố để xem danh sách.</div>';
        return;
    }

    const filteredAgents = agentsData.filter(agent => agent.city === selectedCity);

    if (filteredAgents.length > 0) {
        resultContainer.innerHTML = `<div style="margin-bottom:10px; color:var(--primary); font-size:0.9rem;">Tìm thấy <strong>${filteredAgents.length}</strong> đại lý:</div>`;
        
        filteredAgents.forEach(agent => {
            const html = `
                <div class="agent-card">
                    <div class="agent-info">
                        <h4>${agent.name}</h4>
                        <p><i class="fas fa-map-marker-alt"></i> ${agent.address}</p>
                        <p><i class="fas fa-phone-alt"></i> ${agent.phone}</p>
                    </div>
                    <a href="http://googleusercontent.com/maps.google.com/5{encodeURIComponent(agent.address)}" target="_blank" class="btn-map-sm" title="Chỉ đường trên Google Maps">
                        <i class="fas fa-directions"></i>
                    </a>
                </div>
            `;
            resultContainer.innerHTML += html;
        });
    } else {
        resultContainer.innerHTML = '<div class="no-result"><i class="fas fa-exclamation-circle"></i> Chưa có dữ liệu đại lý tại khu vực này. Vui lòng liên hệ Hotline 0903 988 618.</div>';
    }
}
/* --- CHỨC NĂNG LIGHT/DARK MODE --- */

// 1. Khởi tạo: Kiểm tra localStorage khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    const themeBtnIcon = document.querySelector('#theme-toggle i');

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if(themeBtnIcon) themeBtnIcon.className = 'fas fa-moon'; // Đổi icon thành mặt trăng
    } else {
        if(themeBtnIcon) themeBtnIcon.className = 'fas fa-sun'; // Đổi icon thành mặt trời
    }
});

// 2. Hàm xử lý khi bấm nút
function toggleTheme() {
    const body = document.body;
    const themeBtnIcon = document.querySelector('#theme-toggle i');

    // Toggle class
    body.classList.toggle('light-mode');

    // Kiểm tra xem đang ở chế độ nào sau khi toggle
    const isLight = body.classList.contains('light-mode');

    // Lưu vào bộ nhớ trình duyệt
    localStorage.setItem('theme', isLight ? 'light' : 'dark');

    // Đổi icon nút bấm
    if (isLight) {
        themeBtnIcon.className = 'fas fa-moon'; // Sáng thì hiện mặt trăng (để bấm chuyển sang tối)
    } else {
        themeBtnIcon.className = 'fas fa-sun'; // Tối thì hiện mặt trời
    }
}
/* --- 1. CHỨC NĂNG LIGHT/DARK MODE --- */
document.addEventListener('DOMContentLoaded', () => {
    // Khôi phục giao diện
    const savedTheme = localStorage.getItem('theme');
    const themeBtnIcon = document.querySelector('#theme-toggle i');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if(themeBtnIcon) themeBtnIcon.className = 'fas fa-moon'; 
    }

    // KHÔI PHỤC GIỎ HÀNG KHI VỪA VÀO TRANG
    updateCartBadge();
});

function toggleTheme() {
    const body = document.body;
    const themeBtnIcon = document.querySelector('#theme-toggle i');
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    if(themeBtnIcon) themeBtnIcon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
}

/* --- 2. QUẢN LÝ GIỎ HÀNG (Đã thêm LocalStorage) --- */

// BƯỚC QUAN TRỌNG: Lấy dữ liệu từ bộ nhớ khi tải trang
// Nếu không có dữ liệu cũ thì tạo mảng rỗng []
let cart = JSON.parse(localStorage.getItem('tiendat_cart')) || [];

// Hàm lưu giỏ hàng vào bộ nhớ
function saveCartToStorage() {
    localStorage.setItem('tiendat_cart', JSON.stringify(cart));
    updateCartBadge();
}

// 1. Thêm vào giỏ (Từ Popup Sản Phẩm)
function addToCart() {
    const title = document.getElementById("modal-title").innerText;
    const priceStr = document.getElementById("modal-price").innerText;
    const imgSrc = document.getElementById("modal-img-src").src;
    const qty = parseInt(document.getElementById("modal-quantity").value);
    const price = parseInt(priceStr.replace(/[^0-9]/g, ''));

    // Kiểm tra hàng đã có chưa
    const existingItem = cart.find(item => item.title === title);
    if (existingItem) {
        existingItem.qty += qty;
    } else {
        cart.push({ title, price, img: imgSrc, qty });
    }

    saveCartToStorage(); // LƯU NGAY LẬP TỨC
    closeModal(); 
    alert("Đã thêm sản phẩm vào giỏ!");
}

// 2. Cập nhật số trên icon
function updateCartBadge() {
    const badge = document.getElementById("cart-count");
    if(badge) {
        const totalQty = cart.reduce((total, item) => total + item.qty, 0);
        badge.innerText = totalQty;
    }
}

// 3. Mở Modal Giỏ hàng
function openCartModal() {
    const cartModal = document.getElementById("cartModal");
    const container = document.getElementById("cart-items-container");
    const totalPriceEl = document.getElementById("cart-total-price");

    // Luôn lấy dữ liệu mới nhất từ bộ nhớ
    cart = JSON.parse(localStorage.getItem('tiendat_cart')) || [];

    container.innerHTML = ""; 
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-cart">Giỏ hàng đang trống.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.qty;
            const formattedPrice = item.price.toLocaleString('vi-VN') + ' ₫';
            
            container.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.title}">
                    <div class="cart-item-info">
                        <span class="cart-item-title">${item.title}</span>
                        <span class="cart-item-price">${formattedPrice} x ${item.qty}</span>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${index})" title="Xóa">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
    }

    if(totalPriceEl) totalPriceEl.innerText = total.toLocaleString('vi-VN') + ' ₫';
    if(cartModal) cartModal.style.display = "flex";
}

// 4. Xóa sản phẩm
function removeFromCart(index) {
    cart.splice(index, 1);
    saveCartToStorage(); // Lưu lại mảng mới
    openCartModal(); // Vẽ lại danh sách
}

// 5. Thanh toán
function checkout() {
    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
    } else {
        alert("Đơn hàng đã được gửi! Chúng tôi sẽ liên hệ sớm.");
        cart = []; // Xóa sạch giỏ
        saveCartToStorage(); // Lưu giỏ rỗng
        closeCartModal();
    }
}

// 6. Đóng Modal Giỏ hàng
function closeCartModal() {
    const cartModal = document.getElementById("cartModal");
    if(cartModal) cartModal.style.display = "none";
}

/* --- 3. XỬ LÝ CLICK SẢN PHẨM --- */
// Logic mở modal chi tiết sản phẩm
const modal = document.getElementById("productModal");
const modalImg = document.getElementById("modal-img-src");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const cartBtns = document.querySelectorAll(".btn-cart");

cartBtns.forEach(btn => {
    btn.addEventListener("click", function(e) {
        e.preventDefault();
        const card = this.closest(".prod-card");
        if(modal && card) {
            modalImg.src = card.querySelector(".prod-img img").src;
            modalTitle.innerText = card.querySelector(".prod-title").innerText;
            modalPrice.innerText = card.querySelector(".prod-price").innerText;
            modal.style.display = "flex";
        }
    });
});

function closeModal() {
    if(modal) modal.style.display = "none";
}

// Đóng khi click ra ngoài
window.onclick = function(event) {
    if (event.target == modal) modal.style.display = "none";
    if (event.target == document.getElementById("cartModal")) closeCartModal();
}

/* --- 4. TÌM KIẾM ĐẠI LÝ (Giữ nguyên) --- */
// ... (Bạn có thể giữ nguyên phần code searchAgent() ở đây nếu muốn) ...
