// Sổ tay thẻ: de = dùng để làm gì, tu = trình duyệt tự làm gì, ma = ví dụ. an = thẻ không hiện gì trong trang nên không có hình kết quả.
window.VTC=window.VTC||{};
VTC.THE={
p:{de:'Viết một đoạn chữ thường, như một đoạn trong lá thư.',tu:'Mỗi đoạn tự xuống dòng và tự cách đoạn khác một khoảng trống.',ma:'<p>Tiệm mở cửa lúc 8h.</p>\n<p>Chủ Nhật tiệm nghỉ.</p>'},
strong:{de:'Đánh dấu vài chữ quan trọng nằm trong câu.',tu:'Chữ bên trong tự in đậm, vẫn nằm cùng dòng.',ma:'<p>Hôm nay <strong>giảm giá</strong> cả ngày</p>'},
title:{de:'Đặt tên cho trang, viết trong phần `<head>`.',tu:'Tên hiện trên tab của trình duyệt. Trong trang thì không thấy.',ma:'<title>Tiệm Mây</title>',an:1},
head:{de:'Chứa thông tin dành cho máy, như tên trang và chỗ nối file CSS.',tu:'Người xem không thấy phần này trong trang.',ma:'<head>\n  <title>Tiệm Mây</title>\n</head>',an:1},
body:{de:'Chứa mọi thứ người xem nhìn thấy.',tu:'Thứ gì đặt trong đây thì hiện ra trang, từ trên xuống.',ma:'<body>\n  <p>Xin chào</p>\n</body>',ra:'<p>Xin chào</p>'},
h1:{de:'Đặt tên cho cả trang, như tên tờ thông báo.',tu:'Chữ tự to nhất và in đậm, đứng riêng một dòng.',ma:'<h1>Tiệm bánh Mây</h1>\n<p>Chữ thường để so sánh</p>'},
h2:{de:'Đặt tên cho từng mục lớn trong trang.',tu:'Chữ tự in đậm, nhỏ hơn `<h1>` một bậc.',ma:'<h1>Tiệm bánh Mây</h1>\n<h2>Bánh mặn</h2>'},
h3:{de:'Đặt tên cho mục con nằm trong một mục `<h2>`.',tu:'Chữ tự in đậm, nhỏ hơn `<h2>` một bậc.',ma:'<h2>Bánh mặn</h2>\n<h3>Bánh mì chảo</h3>'},
img:{de:'Đưa một tấm ảnh vào trang.',tu:'Máy tự lấy ảnh theo địa chỉ trong `src` rồi hiện ra. Không lấy được thì hiện chữ trong `alt`.',ma:'<img src="meo.svg" alt="Con mèo cam" width="110">',them:[
 ['Thư mục là gì?','[[thumuc|Thư mục]], tiếng Anh là folder, là ngăn chứa đồ trong máy tính. Nó giống chiếc cặp đựng giấy tờ.'],
 ['Thư mục ở đâu ra?','Nó không tự có, bạn là người tạo ra khi bắt đầu làm một trang web. Trên máy Windows, bấm chuột phải ngoài màn hình, chọn New (Mới), rồi Folder (Thư mục), và đặt tên.'],
 ['Bỏ gì vào đó?','Trang web cũng là một [[file|file]], thường tên là `index.html`. Bạn cất file này và chép ảnh vào cùng một thư mục.','tiem-banh       (thư mục)\n  index.html    (trang web)\n  meo.svg       (ảnh)'],
 ['Máy tìm ảnh ở thư mục nào?','Chính là thư mục đang chứa trang web của bạn. Vì ảnh nằm ngay cạnh trang nên `src` chỉ cần ghi tên ảnh.'],
 ['Còn trong app này?','Bạn chưa phải tạo thư mục nào. App đã để sẵn vài tấm ảnh như `meo.svg`, coi như nằm cạnh trang bạn đang viết.']]},
a:{de:'Tạo chữ bấm được để sang trang khác.',tu:'Chữ tự có màu xanh và gạch chân. Bấm vào thì tới địa chỉ trong `href`.',ma:'<a href="thuc-don.html">Xem thực đơn</a>'},
ul:{de:'Liệt kê những món không cần thứ tự, như giấy đi chợ.',tu:'Trước mỗi món tự hiện một dấu chấm tròn. Bạn không phải gõ dấu chấm.',ma:'<ul>\n  <li>Trứng</li>\n  <li>Sữa</li>\n  <li>Rau cải</li>\n</ul>'},
ol:{de:'Liệt kê những việc phải theo thứ tự, như các bước nấu ăn.',tu:'Trước mỗi dòng tự hiện số 1, 2, 3. Bạn không phải gõ số, thêm hay bớt dòng thì máy tự đánh số lại.',ma:'<ol>\n  <li>Đun nước</li>\n  <li>Thả mì</li>\n  <li>Cho gia vị</li>\n</ol>'},
li:{de:'Chứa một món trong danh sách. Có mấy món thì viết mấy thẻ `<li>`.',tu:'Nằm trong `<ul>` thì có dấu chấm, nằm trong `<ol>` thì có số. Mỗi món tự đứng một dòng.',ma:'<ul>\n  <li>Trà đào</li>\n</ul>\n<ol>\n  <li>Trà đào</li>\n</ol>'},
form:{de:'Gom các ô cần điền thành một tờ phiếu, để gửi đi cùng lúc.',tu:'Bản thân nó không hiện gì, chỉ thấy các ô bên trong. Bấm nút gửi thì mọi ô trong phiếu đi cùng nhau.',ma:'<form>\n  <input name="ten">\n  <button>Gửi</button>\n</form>'},
label:{de:'Ghi tên cho một ô, để người điền biết ô đó cần gì.',tu:'Bấm vào chữ thì con trỏ tự nhảy vào ô, nếu `for` trùng với `id` của ô.',ma:'<label for="ten">Họ tên</label>\n<input id="ten">'},
input:{de:'Tạo một ô để người xem điền.',tu:'Tự hiện một ô trống, bấm vào là gõ được.',ma:'<input>'},
'input type="number"':{de:'Hỏi một con số, như số lượng bánh.',tu:'Trên máy tính, ô có mũi tên tăng giảm. Trên điện thoại, bàn phím số tự hiện ra.',ma:'<input type="number" min="1" value="2">'},
'input type="date"':{de:'Hỏi ngày tháng, như ngày nhận bánh.',tu:'Bấm vào thì tự mở tờ lịch để chọn ngày.',ma:'<input type="date">'},
'input type="email"':{de:'Hỏi địa chỉ email.',tu:'Lúc bấm gửi, máy tự nhắc nếu thiếu dấu @.',ma:'<input type="email" placeholder="ten@example.com">'},
'input type="tel"':{de:'Hỏi số điện thoại.',tu:'Trên điện thoại, bàn phím gọi số tự hiện ra. Số 0 ở đầu vẫn giữ nguyên.',ma:'<input type="tel">'},
'input type="password"':{de:'Hỏi mật khẩu.',tu:'Chữ gõ vào tự biến thành dấu chấm, người đứng cạnh không đọc được.',ma:'<input type="password" value="banhmi">'},
select:{de:'Cho người xem chọn một dòng trong danh sách có sẵn.',tu:'Tự hiện một ô có mũi tên, bấm vào thì danh sách xổ ra. Dòng đầu tiên được chọn sẵn.',ma:'<select>\n  <option>Nhỏ</option>\n  <option>Vừa</option>\n  <option>Lớn</option>\n</select>'},
option:{de:'Là một dòng để chọn, nằm trong `<select>`.',tu:'Chỉ thấy dòng đang chọn. Bấm vào ô thì các dòng khác mới xổ ra.',ma:'<select>\n  <option>Sáng</option>\n  <option selected>Tối</option>\n</select>'},
'input type="radio"':{de:'Cho chọn đúng một trong vài ý.',tu:'Tự hiện nút tròn. Các nút cùng `name` thì chọn nút này, nút kia tự bỏ.',ma:'<label><input type="radio" name="ca" checked> Sáng</label>\n<label><input type="radio" name="ca"> Tối</label>'},
'input type="checkbox"':{de:'Cho tích có hoặc không, tích nhiều ô cũng được.',tu:'Tự hiện ô vuông, bấm một lần thì có dấu tích, bấm lần nữa thì bỏ.',ma:'<label><input type="checkbox" checked> Trân châu</label>\n<label><input type="checkbox"> Thạch</label>'},
button:{de:'Tạo một nút để bấm.',tu:'Chữ bên trong tự có khung nút bao quanh. Nằm trong `<form>` thì bấm vào là gửi phiếu.',ma:'<button>Đặt bánh</button>'},
header:{de:'Đánh dấu khu đầu trang, thường có tên tiệm và lối đi.',tu:'Tự đứng riêng một hàng, không tự tô màu hay kẻ khung.',ma:'<header>Tiệm Mây</header>\n<p>Phần bên dưới</p>'},
nav:{de:'Gom các đường dẫn chính của trang, như bảng chỉ lối.',tu:'Không tự trang trí gì. Người dùng máy đọc màn hình nhảy thẳng tới đây được.',ma:'<nav>\n  <a href="#banh">Bánh</a>\n  <a href="#gia">Giá</a>\n</nav>'},
main:{de:'Đánh dấu nội dung chính, thứ người xem vào trang để tìm.',tu:'Tự đứng riêng một hàng, không tự trang trí gì.',ma:'<header>Tiệm Mây</header>\n<main>Bánh mì 25.000 đồng</main>'},
section:{de:'Gom một chủ đề thành một khu, thường có tiêu đề riêng.',tu:'Không tự kẻ khung hay tô màu. Muốn đẹp thì dùng CSS, ngôn ngữ lo phần nhìn.',ma:'<section>\n  <h2>Thực đơn</h2>\n  <p>Bánh mì, cà phê</p>\n</section>'},
footer:{de:'Đánh dấu khu cuối trang, thường ghi giờ mở cửa và liên hệ.',tu:'Nằm đúng chỗ bạn viết, không tự chạy xuống đáy. Vì vậy bạn viết nó sau cùng.',ma:'<main>Bánh mì 25.000 đồng</main>\n<footer>Mở cửa 8h</footer>'},
div:{de:'Là cái hộp trống để gom vài thứ lại, dùng khi không có thẻ nào hợp hơn.',tu:'Tự đứng riêng một hàng. Ngoài ra không có gì thay đổi.',ma:'<div>Hộp một</div>\n<div>Hộp hai</div>'},
link:{de:'Nối file CSS vào trang, viết trong phần `<head>`.',tu:'Trang tự nhận màu và cỡ chữ ghi trong file đó. Bản thân thẻ không hiện ra.',ma:'<link rel="stylesheet" href="style.css">',an:1,them:[['File style.css ở đâu ra?','Bạn tự tạo file này và cất trong cùng [[thumuc|thư mục]] với trang web. Máy tìm nó ở ngay cạnh trang, giống như tìm ảnh.']]},
span:{de:'Bọc vài chữ trong câu để trang trí riêng bằng CSS.',tu:'Chưa có CSS thì không đổi gì. Chữ vẫn nằm cùng dòng.',ma:'<p>Giá chỉ <span style="color: crimson">25.000 đồng</span></p>'},
b:{de:'Làm vài chữ nổi lên cho dễ nhìn, không mang ý quan trọng.',tu:'Chữ bên trong tự in đậm. Ý quan trọng thật thì dùng `<strong>`.',ma:'<p><b>Lớp vẽ</b> tối thứ Ba</p>'},
'meta name="viewport"':{de:'Dặn điện thoại hiện trang vừa bề ngang màn hình. Viết trong phần `<head>`.',tu:'Chữ có cỡ dễ đọc, không bị thu nhỏ như trang máy tính. Bản thân thẻ không hiện ra.',ma:'<meta name="viewport"\n  content="width=device-width, initial-scale=1">',an:1},
script:{de:'Nối file JavaScript vào trang.',tu:'Máy đọc tới đây thì chạy code trong file đó. Bản thân thẻ không hiện ra.',ma:'<script src="app.js"></script>',an:1},
br:{de:'Xuống dòng trong cùng một đoạn, như khi ghi địa chỉ hay lời thơ.',tu:'Chữ phía sau tự xuống dòng mới, không có khoảng trống thêm.',ma:'<p>Tiệm Mây<br>Mở cửa 8h</p>'}
};
// Bài nào giới thiệu thẻ nào
// thẻ đi kèm, không phải mục tiêu chính của bài: gập lại để mỗi bài chỉ tập trung một việc
VTC.THE_PHU={t1b1:['strong','head','title','body'],t1b2:['h3','p'],t2b1:['form'],t2b2:['input type="email"','input type="tel"','input type="password"'],t2b3:['input type="radio"'],t2b5:['nav','section','div']};
VTC.THE_BAI={t1b1:['p','strong','head','title','body'],t1b2:['h1','h2','h3','p'],t1b3:['img'],t1b4:['a'],t1b5:['ul','ol','li'],t1tt:['h1','h2','p','img','a','ul','ol','li'],
t2b1:['form','label','input'],t2b2:['input type="number"','input type="date"','input type="email"','input type="tel"','input type="password"'],t2b3:['select','option','input type="radio"','input type="checkbox"'],t2b4:['form','button'],t2b5:['header','nav','main','section','footer','div'],t2tt:['header','main','form','label','input','select','option','button'],
t3b1:['link'],t3b4:['span'],t4b3:['b'],t4b5:['meta name="viewport"'],t5b1:['script'],t10tt:['br']};
