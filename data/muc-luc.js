// Mục lục: thứ tự các bài trong app. Thêm bài mới thì ghi tên vào đây.
window.VTC=window.VTC||{};
VTC.NGAY_KIEM='30/12/2026';
VTC.MUC=[
{tuan:1,ten:'HTML, khung của trang',file:'tuan-01.js',bai:[['t1b1','HTML là khung nhà'],['t1b2','Tiêu đề và đoạn văn'],['t1b3','Hình ảnh'],['t1b4','Đường dẫn'],['t1b5','Danh sách'],['t1tt','Trang giới thiệu bản thân','t']]},
{tuan:2,ten:'HTML, bảng và biểu mẫu',file:'tuan-02.js',bai:[['t2b1','Ô nhập và nhãn'],['t2b2','Các kiểu ô nhập'],['t2b3','Chọn trong danh sách'],['t2b4','Nút gửi và ô bắt buộc'],['t2b5','Bố cục trang'],['t2tt','Trang đăng ký lớp học','t']]},
{tuan:3,ten:'CSS, màu sắc và khoảng cách',file:'tuan-03.js',bai:[['t3b1','CSS là sơn nhà'],['t3b2','Màu nền và mã màu'],['t3b3','Chữ to, chữ đậm'],['t3b4','Đặt tên nhóm bằng class'],['t3b5','Khoảng cách trong và ngoài'],['t3tt','Làm đẹp trang giới thiệu','t']]},
{tuan:4,ten:'CSS, sắp xếp cho mọi màn hình',file:'tuan-04.js',bai:[['t4b1','Viền và bo góc'],['t4b2','Xếp hàng ngang với flex'],['t4b3','Căn giữa và đẩy hai đầu'],['t4b4','Chia ô với grid'],['t4b5','Vừa với điện thoại'],['t4tt','Làm đẹp trang đăng ký','t']]},
{tuan:5,ten:'JavaScript, hộp và phép tính',file:'tuan-05.js',bai:[['t5b1','Bảo máy nói'],['t5b2','Biến là chiếc hộp'],['t5b3','Chữ và số'],['t5b4','Phép tính'],['t5b5','Ghép chữ với hộp'],['t5tt','Máy tính tiền bán hàng','t']]},
{tuan:6,ten:'JavaScript, nếu thì và hàm',file:'tuan-06.js',bai:[['t6b1','Nếu thì'],['t6b2','Không thì sao'],['t6b3','Hàm là công thức'],['t6b4','Nguyên liệu và món ra'],['t6b5','Bấm nút thì làm'],['t6tt','Trò đoán số','t']]},
{tuan:7,ten:'JavaScript, danh sách và vòng lặp',file:'tuan-07.js',bai:[['t7b1','Danh sách'],['t7b2','Thêm món vào danh sách'],['t7b3','Vòng lặp'],['t7b4','Đối tượng'],['t7b5','Danh sách các đối tượng'],['t7tt','Danh sách việc cần làm','t']]},
{tuan:8,ten:'JavaScript, làm trang biết phản hồi',file:'tuan-08.js',bai:[['t8b1','Đổi chữ trên trang'],['t8b2','Thêm thẻ mới vào trang'],['t8b3','Lưu dữ liệu trên máy'],['t8b4','Lấy dữ liệu từ mạng'],['t8b5','Đọc lỗi và tự sửa'],['t8tt','Sổ chi tiêu','t']]},
{tuan:9,ten:'Git và GitHub',file:'tuan-09.js',bai:[['t9b1','Git là máy chụp ảnh'],['t9b2','Chọn rồi mới chụp'],['t9b3','Xem lại album'],['t9b4','Lấy lại bản cũ'],['t9b5','Đưa web lên mạng'],['t9tt','Một ngày làm việc với Git','t']]},
{tuan:10,ten:'Code cùng AI',file:'tuan-10.js',bai:[['t10b1','Nhờ AI cho rõ'],['t10b2','Đọc code AI viết'],['t10b3','Tìm chỗ AI làm sai'],['t10b4','Không đưa bí mật cho AI'],['t10b5','Làm cùng Claude Code'],['t10tt','Sửa app AI viết dở','t']]},
{tuan:11,ten:'Dự án thật và phỏng vấn',file:'tuan-11.js',bai:[['t11b1','Viết code trên máy của bạn'],['t11da1','Dự án 1: Trang cá nhân','d'],['t11pv1','Phỏng vấn: kể về dự án'],['t11da2','Dự án 2: Công cụ cho công việc','d'],['t11pv2','Phỏng vấn: giải thích cho người ngoài nghề']]},
{tuan:12,ten:'Dự án của riêng bạn',file:'tuan-12.js',bai:[['t12pv3','Phỏng vấn: gặp lỗi thì làm gì'],['t12da3','Dự án 3: Ý tưởng của riêng bạn','d'],['t12pv4','Phỏng vấn: bạn dùng AI ra sao']]},
{tuan:13,nga:'web',ten:'Làm web',file:'nga-web.js',bai:[['w1','TypeScript: dán nhãn cho hộp'],['w2','TypeScript: hàm có nhãn'],['w3','TypeScript: khuôn cho đối tượng'],['w4','React: ghép trang từ mảnh nhỏ'],['w5','React: đưa đồ vào mảnh'],['w6','React: mảnh biết nhớ']]},
{tuan:14,nga:'tudong',ten:'Tự động hoá việc văn phòng',file:'nga-tudong.js',bai:[['p1','Python: chào bạn mới'],['p2','Python: đi qua danh sách'],['p3','Python: nếu thì'],['p4','Python: viết hàm'],['p5','Python: đọc bảng tính'],['p6','Python: tự làm báo cáo']]},
{tuan:15,nga:'dulieu',ten:'Dữ liệu',file:'nga-dulieu.js',bai:[['s1','SQL: hỏi bảng dữ liệu'],['s2','SQL: lọc dòng'],['s3','SQL: xếp và lấy vài dòng'],['s4','SQL: đếm và cộng'],['s5','SQL: gom theo nhóm'],['s6','SQL: ghép hai bảng']]}
];
VTC.NGA=[
{id:'web',ten:'Làm web',icon:'🌐',mo:'TypeScript, React',sap:['React: ô nhập và biểu mẫu','React: lấy dữ liệu từ mạng','Next.js: trang nhiều mục','Kiểm thử tự động','Đưa ứng dụng React lên mạng']},
{id:'tudong',ten:'Tự động hoá việc văn phòng',icon:'⚙️',mo:'Python, bảng tính',sap:['Đọc và ghi file Excel','Đổi tên hàng loạt file','Tạo file Word từ mẫu','Lấy dữ liệu từ Google Sheets','Hẹn giờ cho máy tự chạy']},
{id:'dulieu',ten:'Dữ liệu',icon:'📊',mo:'SQL cơ bản',sap:['Thêm, sửa, xoá dòng an toàn','Tự thiết kế bảng','LEFT JOIN và ô trống','Vẽ biểu đồ từ dữ liệu','Phân tích dữ liệu bằng Python']}
];
