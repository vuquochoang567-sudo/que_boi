// Chỉnh tên, đường dẫn và mã quà theo chương trình thực tế của công ty.
const eventConfig = {
  // Mã sự kiện dùng để nhận biết lượt đang xem trong lịch sử trình duyệt.
  eventId: "drviet-gieo-que-01",
  company: "Dụng cụ Y khoa DRVIET",
  facebook: "https://www.facebook.com/dungcuykhoadrviet",
  // Để trống để tạo QR theo địa chỉ trang đang mở.
  publicUrl: "",
  // Mã mẫu. {so} được thay bằng số quẻ từ 01 đến 30.
  giftCode: "DRVIET-{so}",
};

const wishes = [
  ["An khang", "Chúc bạn một năm khỏe mạnh, sáng thức dậy thấy lòng nhẹ tênh, tối về luôn có người đợi cơm."],
  ["Tài lộc", "Đầu năm đón lộc, giữa năm sinh lời, cuối năm đủ đầy. Chúc bạn sớm chạm tới mục tiêu mình đã đặt ra."],
  ["Bình an", "Mong mỗi chuyến đi của bạn đều thuận đường, mỗi lần trở về đều có tiếng cười rộn rã."],
  ["Như ý", "Chúc điều bạn hằng mong sớm thành hiện thực, lại thêm vài niềm vui bất ngờ mà bạn chưa từng nghĩ tới."],
  ["Sum vầy", "Chúc nhà bạn năm mới có thật nhiều dịp quây quần, mâm cơm thêm chén đũa, câu chuyện mãi chẳng vơi."],
  ["Khởi sắc", "Năm mới chúc bạn đủ tự tin để bắt đầu điều từng trì hoãn. Bước nhỏ hôm nay sẽ đưa bạn đi thật xa."],
  ["Phú quý", "Chúc bạn làm ăn thuận lợi, tiền dành dụm ngày một nhiều và vẫn dư dả thời gian cho những người mình thương."],
  ["Cát tường", "Mong bạn đón xuân với tin vui gõ cửa, có bạn hiền đồng hành và gặp nhiều điều lành suốt bốn mùa."],
  ["Vạn sự hanh thông", "Chúc bạn gỡ được những nút thắt còn vướng từ năm cũ và tìm thấy lối đi sáng sủa cho dự định mới."],
  ["Sức khỏe dồi dào", "Mong bạn ăn ngon, ngủ sâu và luôn tràn đầy năng lượng để tận hưởng từng ngày của năm mới."],
  ["Đắc lộc", "Chúc cửa hàng đông khách, công việc đều tay, mỗi ngày mở cửa đều có thêm một tin vui."],
  ["Thuận buồm xuôi gió", "Chúc những kế hoạch bạn ấp ủ sớm gặp thời cơ, đi đến đâu cũng có người nhiệt tình giúp sức."],
  ["Duyên lành", "Mong năm nay bạn gặp những người khiến mình thấy ấm lòng, cùng nhau viết nên thật nhiều kỷ niệm đẹp."],
  ["Hỷ sự", "Chúc gia đình bạn liên tiếp đón tin mừng, hết dịp nâng ly này lại tới ngày vui khác."],
  ["Tấn tới", "Chúc bạn học thêm được điều hay, làm chủ một kỹ năng mới và tự hào về những tiến bộ của chính mình."],
  ["Viên mãn", "Mong bạn có một năm trọn vẹn, được làm việc mình yêu, ở bên người mình quý và sống những ngày đáng nhớ."],
  ["Hoa khai phú quý", "Chúc những hạt mầm bạn kiên trì vun trồng năm qua sẽ nở hoa rực rỡ và kết trái ngọt trong năm nay."],
  ["Vững vàng", "Chúc bạn giữ được sự bình tĩnh trước chuyện khó, đủ can đảm để chọn điều đúng và đủ kiên nhẫn để đi đến cùng."],
  ["Thảnh thơi", "Mong năm mới dành tặng bạn nhiều buổi sáng thong thả, một tách trà thơm và thời gian cho sở thích riêng."],
  ["Đại cát", "Chúc bạn gặp cơ hội đúng lúc, nắm bắt thật nhanh và thành công hơn cả điều từng mong đợi."],
  ["Gia đạo an vui", "Chúc ông bà mạnh khỏe, con cháu thuận hòa, trong nhà lúc nào cũng rộn tiếng nói cười như ngày Tết."],
  ["May mắn", "Mong bạn tình cờ tìm được thứ đã kiếm bấy lâu, gặp lại người mình nhớ và nhận một món quà bất ngờ."],
  ["Sự nghiệp thăng hoa", "Chúc công sức của bạn được ghi nhận, đồng nghiệp luôn sát cánh và mỗi ngày đi làm đều có thêm động lực."],
  ["Tâm an", "Mong bạn đặt xuống những muộn phiền cũ, ngủ một giấc thật ngon và đón ngày mới với lòng nhẹ nhõm."],
  ["Xuân tươi", "Chúc bạn giữ được nét tươi vui của ngày xuân trong cả những ngày bận rộn nhất của năm."],
  ["Lộc bất ngờ", "Mong năm mới mang đến một khoản thu ngoài dự tính, vừa đủ để bạn thực hiện chuyến đi mình hằng ao ước."],
  ["Tri kỷ", "Chúc bạn có người để kể chuyện vui, có người lắng nghe lúc mệt và có thật nhiều lần hẹn nhau rồi gặp được."],
  ["Bứt phá", "Chúc bạn vượt qua giới hạn cũ, thử sức ở lĩnh vực mình tò mò và tìm ra một tài năng mới của bản thân."],
  ["Đủ đầy", "Mong bạn có đủ sức khỏe để đi xa, đủ yêu thương để trở về và đủ thời gian để tận hưởng những gì mình có."],
  ["Phúc lộc song toàn", "Chúc bạn đón một năm nhà cửa ấm êm, công việc phát đạt, phúc đến cùng xuân và lộc ở lại suốt năm."],
];
