// Tuần 12: dự án của riêng bạn
(function(){const C='https://code.claude.com/docs/en/',H='https://docs.github.com/en/',M='https://developer.mozilla.org/en-US/docs/';
VTC.bai({id:'t12pv3',ten:'Phỏng vấn: gặp lỗi thì làm gì',loai:'chu',lam:'Trình bày cách mình tìm và sửa một lỗi.',
nhin:'Bóng đèn không sáng, bạn xem bóng, xem công tắc, rồi xem cầu dao. Tìm lỗi trong code cũng là loại trừ từng chỗ như vậy.',
hinh:h=>h.v(['Đọc lỗi','Thu nhỏ','Sửa 1 chỗ','Thử lại'].map((t,i)=>h.hien(i,2.5,h.hop(10+i*93,64,82,56,{t,c:14,m:['#fb923c','#fbbf24','#22d3ee','#34d399'][i]}),i?h.ten(10+i*93-11,92,10+i*93,92):''))),
doan:{hoi:'Trang bấm nút không chạy. Việc đầu tiên nên làm là gì?',chon:['Mở Console đọc thông báo lỗi','Viết lại từ đầu','Đổi máy khác'],dung:0,giai:'Thông báo lỗi thường chỉ đúng dòng. Đọc nó trước, tiết kiệm rất nhiều thời gian.'},
noi:{hoi:'Kể một lần code của bạn bị lỗi và cách bạn tìm ra.',y:['Nói được lỗi hiện ra thế nào.','Nói được bạn thu hẹp chỗ lỗi bằng cách nào.','Nói được nguyên nhân thật.','Nói được cách bạn kiểm tra lại sau khi sửa.'],mau:'Sổ chi tiêu của mình tính tổng ra 5000070000 thay vì 120000. Mình in từng khoản bằng console.log và thấy số tiền đang là chữ. Ô nhập luôn trả về chữ nên máy dán liền lại. Mình đổi sang số bằng Number, rồi thử lại với ba khoản khác nhau.'},
ly:[['Sửa từng chỗ một','Đổi ba thứ cùng lúc thì không biết thứ nào có tác dụng.'],['Làm lỗi xuất hiện lại','Biết chắc bấm gì thì lỗi hiện là đã đi được nửa đường.'],['Hỏi người khác đúng cách','Nói bạn muốn gì, đã thử gì, và lỗi ghi gì. Hỏi AI cũng theo khuôn này.']],
on:[['Vì sao chỉ sửa một chỗ mỗi lần?',['Để biết chỗ nào có tác dụng','Để lâu hơn','Vì máy chậm'],0,'Sửa nhiều chỗ cùng lúc dễ thêm lỗi mới.'],['Đọc lỗi ở đâu?',['Mục Console của trình duyệt','Trong file ảnh','Trên GitHub'],0,'Trên máy tính, bấm F12 rồi chọn Console.']],
nguon:[['Lỗi ở đâu',M+'Learn_web_development/Core/Scripting/What_went_wrong']]});

VTC.bai({id:'t12da3',ten:'Dự án 3: Ý tưởng của riêng bạn',loai:'js',lam:'Tự nghĩ, tự làm và đưa một sản phẩm nhỏ lên mạng.',
nhin:'Ba tháng trước bạn chưa biết thẻ `<p>` là gì. Giờ tới lượt món của riêng bạn, nhỏ thôi, nhưng là bạn quyết định.',
hinh:h=>h.v(h.hien(0,3,h.chu(66,100,'💡',{c:44})),h.hien(1,3,h.ten(104,86,140,86),h.chu(180,100,'🛠',{c:44})),h.hien(2,3,h.ten(220,86,256,86),h.chu(310,100,'🌐',{c:44})),h.chu(66,140,'nghĩ',{c:14}),h.chu(180,140,'làm',{c:14}),h.chu(310,140,'lên mạng',{c:14})),
viecDuAn:'Chọn thứ bạn muốn có thật. Làm bản nhỏ nhất dùng được trước.',
duan:['Viết 3 ý tưởng, chọn cái nhỏ nhất mà bạn sẽ dùng thật.','Viết lời nhờ 4 phần: làm gì, cho ai, chi tiết, xong khi.','Bỏ bớt cho tới khi chỉ còn một chức năng chính.','Commit lúc bắt đầu, rồi làm cùng AI từng bước.','Đọc lại code, giải thích được từng hàm bằng lời của mình.','Thử trên điện thoại, thử bỏ trống, thử nhập sai.','Soát lại: không có mật khẩu, không có thông tin riêng.','Viết `README.md` 5 dòng: đây là gì, dùng thế nào.','Đưa lên mạng và gửi link cho ít nhất một người.'],
ly:[['Gợi ý ý tưởng','Thẻ học từ vựng, sổ thu chi nhóm, trang mời sự kiện, bảng lịch lớp học.'],['Bản nhỏ nhất dùng được','Thẻ từ vựng chỉ cần lật qua lật lại 10 từ. Chấm điểm, âm thanh để bản sau.'],['README là gì','Đây là tờ giới thiệu ở đầu kho GitHub. Nhà tuyển dụng thường đọc nó trước khi xem code.'],['Kẹt lại quá lâu','Kẹt quá một buổi thì bỏ bớt chức năng đó. Xong trước, thêm sau.']],
on:[['Bản đầu tiên nên có mấy chức năng chính?',['Một','Năm','Càng nhiều càng tốt'],0,'Làm xong một thứ dùng được rồi mới thêm.'],['README dùng để làm gì?',['Giới thiệu dự án cho người xem','Lưu mật khẩu','Chạy code'],0,'Vài dòng nói đây là gì và dùng thế nào.']],
nguon:[['Quy trình thường gặp',C+'common-workflows'],['Tạo trang GitHub Pages',H+'pages/getting-started-with-github-pages/creating-a-github-pages-site']]});

VTC.bai({id:'t12pv4',ten:'Phỏng vấn: bạn dùng AI ra sao',loai:'chu',lam:'Nói rõ cách mình dùng AI an toàn và có kiểm tra.',
nhin:'Người đầu bếp dùng máy xay vẫn phải nếm trước khi bưng ra. Công ty muốn nghe bạn dùng AI để làm nhanh, và vẫn tự kiểm tra.',
hinh:h=>h.v(h.hop(20,60,96,64,{t:['🤖','AI viết'],c:15}),h.hien(0,2,h.ten(120,92,142,92),h.hop(146,60,96,64,{t:['👀','bạn soát'],c:15,m:'#fbbf24'})),h.hien(1,2,h.ten(246,92,268,92),h.hop(272,60,96,64,{t:['✅','rồi dùng'],c:15,m:'#34d399'}))),
doan:{hoi:'Câu trả lời nào khiến công ty yên tâm nhất?',chon:['"Mình nhờ AI viết nháp, tự chạy thử và không đưa dữ liệu khách vào."','"AI làm hết, mình chỉ gửi đi."','"Mình không bao giờ dùng AI."'],dung:0,giai:'Câu đầu cho thấy bạn nhanh, cẩn thận và giữ bí mật cho khách. Đó là ba điều công ty cần.'},
noi:{hoi:'Bạn dùng AI trong công việc như thế nào?',y:['Nói được một việc cụ thể đã nhờ AI.','Nói được cách kiểm tra kết quả.','Nói được thứ không bao giờ đưa cho AI.','Nói được phần nào vẫn do mình quyết định.'],mau:'Mình hay nhờ AI viết nháp code và giải thích chỗ lạ. Mình đọc lại từng hàm, rồi thử với con số đã biết trước đáp án. Dữ liệu khách và mật khẩu thì mình không đưa vào, cần thì dùng dữ liệu giả. Làm gì, bỏ gì và khi nào đưa lên mạng vẫn là mình quyết.'},
ly:[['Mang theo ví dụ','Mở trang bạn làm, chỉ một chỗ AI viết sai và cách bạn phát hiện ra.'],['Hỏi ngược lại','"Công ty mình có quy định gì khi dùng AI không ạ?" là câu hỏi rất được lòng.'],['Đường đi tiếp','Xong tuần này, ba ngả trên bản đồ sẽ mở: Làm web, Tự động hoá việc văn phòng, Dữ liệu.']],
on:[['Thứ gì không đưa cho AI?',['Dữ liệu khách và mật khẩu','Code tính tổng','Câu hỏi về CSS'],0,'Cần ví dụ thì dùng dữ liệu giả.'],['Trước khi dùng code AI viết, bạn làm gì?',['Đọc và chạy thử','Gửi đi ngay','Đổi tên file'],0,'Người dùng nó là người chịu trách nhiệm.']],
nguon:[['An toàn',C+'security'],['Dữ liệu được dùng thế nào',C+'data-usage']]});
})();
