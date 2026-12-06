---
title: "Kiểm thử sau đóng gói chip công suất IGBT, SiC MOSFET & Si MOSFET"
description: "Đo kiểm ở mức wafer chỉ xác nhận bán dẫn trần; công đoạn kiểm thử sau đóng gói (Final Test & Qualification) trên IGBT, SiC MOSFET và Si MOSFET mới phát hiện lỗ rỗng mối hàn, suy ha..."
layout: doc
aside: false
pageClass: html-viewer-page
---

<HtmlViewer
  src="/topics/03-power-semi/Ki%E1%BB%83m%20th%E1%BB%AD%20sau%20%C4%91%C3%B3ng%20g%C3%B3i_igbt_sic_mosfet_si_mosfet.html"
  title="Kiểm thử sau đóng gói chip công suất IGBT, SiC MOSFET & Si MOSFET"
  topic="Bán Dẫn & Linh Kiện Công Suất"
  topicLink="/topics/03-power-semi/"
  typeLabel="Phân tích kỹ thuật"
  typeKey="article"
  filename="Kiểm thử sau đóng gói_igbt_sic_mosfet_si_mosfet.html"
  :sizeKB="2586"
/>

<!-- Nội dung phục vụ tìm kiếm toàn văn (Minisearch) -->
<div class="sr-only-search-index" aria-hidden="true">

## Kiểm thử sau đóng gói chip công suất IGBT, SiC MOSFET & Si MOSFET

Đo kiểm ở mức wafer chỉ xác nhận bán dẫn trần; công đoạn kiểm thử sau đóng gói (Final Test & Qualification) trên IGBT, SiC MOSFET và Si MOSFET mới phát hiện lỗ rỗng mối hàn, suy ha...

### Kiểm thử sau đóng gói quyết định độ tin cậy và giới hạn vận hành thực của linh kiện công suất
### Vì sao đo ở mức wafer không thể thay thế kiểm thử sau đóng gói
### Kiểm thử thành phẩm 100% (Production Final Test / ATE)
### Kiểm thử đặc tính & độ tin cậy (Characterization & Qualification)
### Phép thử tĩnh: Cách xây dựng bài đo điện áp tối đa ( V max ) và dòng rò
### Đo dòng tối đa ( I D,max , I C,max ) và các phép thử phá hủy chịu tải
### Phép thử Tuyết lở (UIS / Avalanche)
### Phép thử Chịu ngắn mạch (SCWT)
### Vùng làm việc an toàn (FBSOA & RBSOA)
### Xây dựng mạch thử xung kép (DPT) và xác định tần số làm việc tối đa ( f sw,max )
### Trình tự 3 pha của chuỗi xung kép và kỹ thuật đo chống sai số
### Cách xác định tần số làm việc tối đa ( f sw,max )
### Đo nhiệt độ tiếp giáp ( T j ), nhiệt độ vỏ ( T c ) và nhiệt trở R th(j-c) theo chuẩn JESD51-14
### Bước 1 & 2: Đo T j bằng tham số điện nhạy nhiệt (TSEP)
### Bước 3: Xác định R th(j-c) theo phương pháp Hai giao diện (TDI)
### Hai bẫy sai số phổ biến khi đo T j và T c thực tế
### Ma trận kiểm thử độ tin cậy sau đóng gói và thiết bị xây dựng phòng thí nghiệm
### Danh mục thiết bị chuẩn để xây dựng trạm test chip công suất
### Nguồn tài liệu tham khảo

Kiểm thử sau đóng gói quyết định độ tin cậy và giới hạn vận hành thực của linh kiện công suất Đo kiểm ở mức wafer chỉ xác nhận bán dẫn trần; công đoạn kiểm thử sau đóng gói (Final Test & Qualification) trên IGBT, SiC MOSFET và Si MOSFET mới phát hiện lỗ rỗng mối hàn, suy hao dây nối, dịch chuyển điện áp ngưỡng và xác lập chính xác điện áp tối đa, dòng cực đại, nhiệt độ tiếp giáp T j cùng trần tần số làm việc. 10 kV / 1500 A Dải đo tĩnh tiêu chuẩn phòng thí nghiệm (như Keysight B1505A ) với xung ngắn 10 µs và độ phân giải dòng rò dưới picoamp. 2–3 µs vs 5–10 µs Thời gian chịu ngắn mạch (SCWT) của SiC MOSFET ngắn hơn nhiều so với Si IGBT do mật độ dòng bão hòa cao và diện tích die nhỏ ( Wolfspeed ). 150–175 °C Trần nhiệt độ tiếp giáp T j,max chuẩn công nghiệp và ô tô, là giới hạn vật lý trực tiếp chi phối cả dòng liên tục I D /I C lẫn tần số đóng cắt tối đa. Chuỗi kiểm thử bốn tầng sàng lọc khuyết tật cơ-nhiệt-điện phát sinh trong quá trình đóng gói chip công suất Cấu trúc vật lý từ die bán dẫn, dây nối (wire bonds), lớp hàn (solder/sinter), đế đồng đến vỏ đúc, liên kết trực tiếp với bốn nhóm phép thử sau đóng gói theo hệ thống tiêu chuẩn IEC 60747, JEDEC và ECPE AQG 324. Vì sao đo ở mức wafer không thể thay thế kiểm thử sau đóng gói Trước khi đóng gói, mỗi die bán dẫn trên tấm wafer đã qua kiểm tra bằng kim dò (wafer probing) để loại bỏ chip lỗi sớm. Tuy nhiên, quá trình cắt die (dicing), hàn gắn đế (die attach bằng thiếc hàn hoặc bạc thiêu kết), hàn dây nhôm/đồng (wire bonding), đổ gel cách điện hoặc đúc nhựa epoxy tạo ra hàng loạt ứng suất cơ học, nhiệt và điện trường mới mà wafer probing hoàn toàn không thể nhìn thấy. Trong sản xuất thực tế, các nhà sản xuất lớn như Infineon Technologies bắt buộc mọi module công suất phải vượt qua bài kiểm tra cuối dây chuyền (End-of-Line Production Test) theo chuẩn IEC 60747-8 (MOSFET), IEC 60747-9 (IGBT) và IEC 60747-15 (module cách ly). Công đoạn này tách bạch rõ hai tuyến kiểm thử có mục tiêu khác nhau: Kiểm thử thành phẩm 100% (Production Final Test / ATE) Thực hiện trên 100% sản phẩm xuất xưởng bằng máy đo tự động tốc độ cao (Automatic Test Equipment). Mục tiêu là loại bỏ lỗi đóng gói tức thời mà không làm suy giảm tuổi thọ linh kiện: Phát hiện đứt/bong dây nối (wire-bond lift) làm tăng bất thường điện trở dẫn R DS(on) hoặc điện áp bão hòa V CE(sat) . Phát hiện nứt die siêu vi, nhiễm bẩn bề mặt hoặc lỗi oxit cổng thông qua dòng rò I DSS /I CES và I GSS /I GES . Kiểm tra điện áp cách ly V iso giữa toàn bộ chân lực với đế tản nhiệt trên module công suất ( Infineon Viso Final Test ). Phân loại (binning) tham số V th và V CE(sat) để ghép song song nhiều chip hoặc nhiều module đồng đều dòng điện. Kiểm thử đặc tính & độ tin cậy (Characterization & Qualification) Thực hiện trên mẫu đại diện theo lô (sampling) nhằm xác lập thông số datasheet và chứng nhận tuổi thọ theo chuẩn AEC-Q101 (linh kiện rời) hoặc ECPE AQG 324 (module xe điện): Đặc trưng hóa đóng cắt động tốc độ cao bằng phép thử xung kép (Double Pulse Test) để đo E on , E off , E rr và quá áp V DS . Đo nhiệt trở R th(j-c) và trở kháng nhiệt quá độ Z th(j-c) để phát hiện lỗ rỗng lớp hàn (solder voids) và tách lớp đế DBC. Thử nghiệm phá hủy và gia tốc lão hóa: chịu tuyết lở (UIS), chịu ngắn mạch (SCWT), chu kỳ công suất (Power Cycling), HTRB và HTGB kéo dài 1.000–2.000 giờ. Phép thử tĩnh: Cách xây dựng bài đo điện áp tối đa ( V max ) và dòng rò Điện áp đánh thủng tối đa — ký hiệu BV DSS (hoặc V (BR)DSS ) ở Si/SiC MOSFET và V (BR)CES ở IGBT — xác định khả năng chặn điện áp ngược ở trạng thái khóa hoàn toàn. Theo tài liệu ứng dụng AND90158 của onsemi , giá trị này không đo bằng cách áp thẳng một nguồn áp lớn không giới hạn dòng (sẽ phá hủy chip ngay lập tức), mà đo bằng nguồn dòng chuẩn giới hạn dòng cực nhỏ kết hợp vôn kế trở kháng cao (High-Voltage SMU). Quy trình dựng bài đo BV DSS / V (BR)CES : Nối tắt chân Gate với chân Source (hoặc Emitter) sao cho V GS = 0 V (hoặc V GE = 0 V ). Cấp dòng ép (force current) cố định vào chân Drain/Collector ở mức chuẩn datasheet — phổ biến nhất là 250 µA hoặc 1 mA (tới 10 mA cho module dòng lớn) tại T j = 25 °C — rồi đọc điện áp rơi trên linh kiện khi lớp tiếp giáp PN bước vào vùng đánh thủng tuyết lở nhẹ. Bắt buộc kiểm tra thêm ở nhiệt độ thấp ( −40 °C ) vì hệ số nhiệt của điện áp đánh thủng là dương (khoảng +0,1%/K theo Infineon AN2026-10 ): chip đạt 1200 V ở 25 °C có thể tụt xuống quanh 1120 V ở −40 °C. Đo dòng rò trạng thái khóa ( I DSS /I CES ) và rò cổng ( I GSS /I GES ): Cấp điện áp DC cố định bằng 80%–100% V rated (đặt V GS = 0 V ) và đo dòng rò bằng ampe kế độ phân giải picoamp đến nanoamp tại cả 25 °C và T j,max (150–175 °C). Với cổng cách ly, quét V GS tới ngưỡng cực đại (ví dụ ±20 V ở Si MOSFET/IGBT hoặc +20 V / −5 V ở SiC MOSFET) trong khi nối tắt D–S để phát hiện khuyết tật màng oxit SiO 2 . Với module công suất, bổ sung phép đo cách ly V iso : nối chập toàn bộ chân lực và chân điều khiển với nhau, đặt điện áp xoay chiều 50/60 Hz (thường 2,5–6 kV RMS ) giữa nhóm chân này và đế tản nhiệt trong 1 phút (thử mẫu) hoặc nâng áp 20% trong 1 giây (End-of-Line), dòng rò phải dưới ngưỡng quy định (thường < 1 mA). Thông số tĩnh Si MOSFET SiC MOSFET Si IGBT Lưu ý dựng mạch đo Áp đánh thủng ( V max ) BV DSS tại I D = 250 µA , V GS = 0 V BV DSS tại I D = 100 µA–1 mA ; biên độ thực thường cao hơn danh định 15–25% V (BR)CES tại I C = 250 µA–10 mA , V GE = 0 V Giới hạn dòng tuân thủ (compliance) chặt; kiểm tra thêm ở −40 °C Điện áp ngưỡng ( V th ) 2–4 V , ổn định cao, hệ số nhiệt âm 2–4,5 V ; có hiện tượng trễ (hysteresis) do bẫy giao diện oxit V GE(th) = 5–6,5 V tại V CE = V GE SiC bắt buộc có bước pre-conditioning (JEDEC JEP183) trước khi đọc V th Sụt áp / Điện trở dẫn R DS(on) đo xung ngắn, hệ số nhiệt dương mạnh R DS(on) tại V GS = 15–18 V ( Infineon CoolSiC ) V CE(sat) tại V GE = 15 V (có điện áp gối PN ~0,7–1 V) Bắt buộc đo 4 dây Kelvin (Force/Sense) với xung 10–300 µs tránh tự đốt nóng Điện dung ký sinh ( C-V ) C iss , C oss , C rss tại f = 1 MHz Quét thiên á

</div>
