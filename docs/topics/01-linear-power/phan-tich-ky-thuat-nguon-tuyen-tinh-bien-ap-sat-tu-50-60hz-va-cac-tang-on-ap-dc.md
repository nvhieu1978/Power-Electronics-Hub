---
title: "Phân tích kỹ thuật: Nguồn tuyến tính biến áp sắt từ 50/60Hz và các tầng ổn áp DC"
description: "Phân tích nguyên lý, tính toán điện áp và giới hạn nhiệt khi chuyển đổi lưới 220VAC sang các mức 5VDC, ±12VDC và 600VDC, đi qua năm thế hệ ổn áp từ diode Zener đến IC LDO tích hợp ..."
layout: doc
aside: false
pageClass: html-viewer-page
---

<HtmlViewer
  src="/topics/01-linear-power/ph_n_t_ch_k_thu_t_ngu_n_tuy_n_t_nh_bi_n_p_s_t_t_50_60hz_v_c_c_t_ng_n_p_dc.html"
  title="Phân tích kỹ thuật: Nguồn tuyến tính biến áp sắt từ 50/60Hz và các tầng ổn áp DC"
  topic="Nguồn Tuyến Tính & AC/DC"
  topicLink="/topics/01-linear-power/"
  typeLabel="Phân tích kỹ thuật"
  typeKey="article"
  filename="ph_n_t_ch_k_thu_t_ngu_n_tuy_n_t_nh_bi_n_p_s_t_t_50_60hz_v_c_c_t_ng_n_p_dc.html"
  :sizeKB="636"
/>

<!-- Nội dung phục vụ tìm kiếm toàn văn (Minisearch) -->
<div class="sr-only-search-index" aria-hidden="true">

## Phân tích kỹ thuật: Nguồn tuyến tính biến áp sắt từ 50/60Hz và các tầng ổn áp DC

Phân tích nguyên lý, tính toán điện áp và giới hạn nhiệt khi chuyển đổi lưới 220VAC sang các mức 5VDC, ±12VDC và 600VDC, đi qua năm thế hệ ổn áp từ diode Zener đến IC LDO tích hợp ...

### Nguồn tuyến tính biến áp sắt từ 50/60Hz: Từ chỉnh lưu 220VAC đến LDO có điều khiển
### Cách ly & sạch nhiễu EMI
### Nút thắt nằm ở Dropout & Nhiệt
### 600VDC vượt giới hạn IC thường
### Biến áp sắt từ 50/60Hz và bài toán chỉnh lưu 220VAC
### Các đường nguồn thấp áp: 5VDC, +12VDC và −12VDC
### Bài toán điện áp cao 600VDC từ biến áp 50Hz
### Ổn áp Shunt bằng Diode Zener: Đơn giản nhưng tổn hao tĩnh cao
### Họ ổn áp cố định 7805, 7812 và cặp đối xứng âm 7912
### Ngưỡng sụt áp Dropout ~2.0V
### Bẫy thứ tự chân giữa 78xx và 7912
### Bảo vệ ngược cực & Latch-up nguồn đôi
### LM317 / LM117 cho mức 3.3V và bài toán hiệu suất nhiệt
### LDO: Từ loại 3 chân không điều khiển đến LDO có điều khiển thông minh
### LDO không điều khiển (Uncontrolled / 3-pin Fixed & Adj)
### LDO có điều khiển (Controlled LDOs: EN, PG, SS, Tracking)
### Nguyên tắc thiết kế thực chiến và quản lý nhiệt
### Tài liệu tham khảo kỹ thuật

Nguồn tuyến tính biến áp sắt từ 50/60Hz: Từ chỉnh lưu 220VAC đến LDO có điều khiển Phân tích nguyên lý, tính toán điện áp và giới hạn nhiệt khi chuyển đổi lưới 220VAC sang các mức 5VDC, ±12VDC và 600VDC, đi qua năm thế hệ ổn áp từ diode Zener đến IC LDO tích hợp chân điều khiển. 4 µVRMS Sàn nhiễu đầu ra của LDO chính xác ( TPS7A47 ) sau tầng biến áp 50/60Hz, thấp hơn nhiều lần so với nguồn xung, đổi lại hiệu suất tuyến tính bị giới hạn bởi sụt áp (V IN − V OUT ) × I OUT . Cách ly & sạch nhiễu EMI Biến áp lá thép kỹ thuật điện 50/60Hz cách ly hoàn toàn lưới 220VAC và loại bỏ nhiễu chuyển mạch tần số cao, phù hợp cho âm thanh, đo lường RF và tầng khuếch đại nhạy cảm. Nút thắt nằm ở Dropout & Nhiệt Các IC họ 78xx/79xx và LM317 dùng tầng Darlington nên sụt áp tối thiểu tới ~2.0V; khi hạ áp sâu ở dòng lớn, IC tỏa nhiệt mạnh và nhanh chóng chạm ngưỡng bảo vệ nhiệt 125–150°C. 600VDC vượt giới hạn IC thường IC ổn áp 3 chân phổ thông chịu tối đa 35–40V; nguồn 600VDC phải dùng biến áp tăng áp hoặc mạch nhân áp Greinacher kết hợp ổn áp nối tiếp bằng MOSFET/BJT cao áp. Biến áp sắt từ 50/60Hz và bài toán chỉnh lưu 220VAC Trong biến áp sắt từ tần số lưới, sức điện động cảm ứng trên mỗi cuộn dây tuân theo phương trình Faraday: V rms = 4.44 · f · N · B max · A c . Vì tần số 50Hz thấp hơn 60Hz khoảng 16.7%, một biến áp thiết kế chuẩn 60Hz nếu cắm vào lưới 50Hz ở cùng điện áp sẽ bị tăng mật độ từ thông B max thêm 20%, dễ dẫn đến bão hòa lõi thép, tăng dòng không tải và phát nóng cuộn sơ cấp. Ngược lại, biến áp quấn cho 50Hz chạy ở 60Hz hoàn toàn an toàn về từ thông. Khi thiết kế nguồn tuyến tính từ lưới 220VAC (dao động thực tế ±10%, tức 198–242VAC), điện áp DC sau cầu diode chỉnh lưu toàn kỳ và tụ lọc nguồn phải tính theo cả hai cực trị: đỉnh tụ ở điện áp lưới cao nhất (để chọn điện áp chịu đựng của tụ và IC) và đáy gợn sóng (ripple trough) ở điện áp lưới thấp nhất (để đảm bảo IC không bị tụt khỏi vùng ổn áp). V DC,peak = V AC,rms × √2 − 2 × V D | C lọc ≥ I tải / (2 × f lưới × ΔV ripple ) Các đường nguồn thấp áp: 5VDC, +12VDC và −12VDC Với nguồn đối xứng ±12VDC cấp cho Op-Amp hoặc mạch tương tự, giải pháp chuẩn là dùng cuộn thứ cấp có điểm giữa (Center-Tap) dạng 15V-0-15V AC qua cầu diode 4 chân nối đất tại điểm 0V. Sau chỉnh lưu, điện áp DC không tải đạt khoảng 15 × 1.414 − 1.4 ≈ 19.8 VDC (và có thể lên tới ~22V khi lưới tăng +10%), tạo đủ khoảng dự phòng cho cả 7812 lẫn 7912 . Với đường 5VDC , nếu tách riêng một cuộn thứ cấp 8V–9V AC , điện áp DC sau lọc đạt khoảng 10V–11.3V . Tránh lấy trực tiếp từ nhánh +19.8V của khối ±12V đưa vào 7805 vì chênh áp gần 15V sẽ biến 7805 thành một điện trở đốt nhiệt khổng lồ. Bài toán điện áp cao 600VDC từ biến áp 50Hz Không có IC ổn áp tuyến tính 3 chân thông dụng nào chịu được mức 600V. Để tạo 600VDC (phục vụ mạch đèn điện tử, PMT hoặc thí nghiệm cao áp), kỹ sư dùng một trong hai cấu trúc: Cuộn thứ cấp tăng áp (~440–450 VAC): Qua cầu chỉnh lưu dùng diode 1000V (như 1N4007/UF4007), điện áp đỉnh đạt 440 × 1.414 ≈ 622 VDC . Tụ lọc thường phải mắc nối tiếp hai tụ 400V–450V kèm điện trở cân bằng áp và xả tụ (bleeder) song song. Mạch nhân đôi điện áp (Greinacher/Delon): Từ cuộn cách ly ~220–230 VAC, mạch nhân đôi nạp hai tụ nối tiếp để đạt ~620–650 VDC không tải, phù hợp tải dòng nhỏ (vài chục mA) vì nội trở nguồn cao. Để ổn áp 600VDC, phải dùng mạch ổn áp nối tiếp rời sử dụng MOSFET cao áp (ví dụ IRF840/STW20NK50Z) kết hợp chuỗi diode Zener tham chiếu và mạch bảo vệ quá dòng. Biến áp 50/60Hz đa cuộn dây tách biệt khối nguồn thấp áp đối xứng và khối cao áp 600VDC Sơ đồ nguyên lý khối: Cuộn sơ cấp 220VAC cách ly từ tính với các cuộn thứ cấp độc lập, đi qua cầu chỉnh lưu, tụ lọc gợn 100/120Hz và các tầng ổn áp tuyến tính riêng biệt. Ổn áp Shunt bằng Diode Zener: Đơn giản nhưng tổn hao tĩnh cao Mạch ổn áp bằng diode Zener hoạt động theo cơ chế ổn áp song song (shunt regulator) : một điện trở hạn dòng R S mắc nối tiếp với nguồn vào, còn diode Zener mắc phân cực ngược song song với tải. Khi điện áp vào vượt quá ngưỡng đánh thủng ngược V Z , diode dẫn dòng ngược mạnh để ghim điện áp trên tải gần như cố định tại V Z ( Vishay Silicon Zener Diodes ; onsemi Zener Theory ). Về mặt vật lý bán dẫn, diode có V Z < 5.6V hoạt động chủ yếu nhờ hiệu ứng đường hầm lượng tử Zener (hệ số nhiệt âm), trong khi trên 5.6V là hiệu ứng thác lũ Avalanche (hệ số nhiệt dương). Vùng 5.1V–5.6V triệt tiêu hai hiệu ứng này nên cho độ ổn định nhiệt tốt nhất. Nhược điểm chí mạng của mạch shunt là tiêu thụ công suất ngay cả khi không tải : khi ngắt tải ( I L = 0 ), toàn bộ dòng qua R S đổ hết vào diode Zener, dễ làm cháy diode nếu tính sai công suất. Ngoài ra, điện trở động r z của Zener khiến điện áp ra vẫn trôi theo dòng tải và gợn nguồn vào. Do đó, trong thiết kế hiện đại, Zener hiếm khi dùng cấp nguồn trực tiếp mà chủ yếu làm điện áp tham chiếu (V ref ) cho tầng đệm BJT/MOSFET hoặc mạch ổn áp 600VDC. Họ ổn áp cố định 7805, 7812 và cặp đối xứng âm 7912 Khắc phục nhược điểm của Zener, dòng IC 3 chân kinh điển họ 78xx (ổn áp dương: 7805 cho +5V, 7812 cho +12V) và 79xx (ổn áp âm: 7912 cho −12V) tích hợp sẵn nguồn tham chiếu Bandgap, bộ khuếch đại sai số (Error Amplifier), tầng công suất nối tiếp NPN Darlington và mạch tự bảo vệ quá dòng, quá nhiệt ( TI LM340/LM78xx Datasheet ; TI LM79xx Datasheet ). Ngưỡng sụt áp Dropout ~2.0V Do tầng công suất bên trong dùng cấu trúc NPN Darlington (tồn tại 2 mối nối V BE cộng thêm áp bão hòa của mạch lái), điện áp đầu vào luôn phải cao hơn đầu ra tối thiểu 2.0V–2.5V ở dòng 1A. Nghĩa là 7805 cần tối thiểu ~7.5V ở đáy gợn sóng, còn 7812 cần ~14.5V. Bẫy thứ tự chân giữa 78xx và 7912 Một lỗi lắp ráp phổ biến trên vỏ TO-220: trên 7805/7812 , chân 1 là IN, chân 2 là GND (nối với lưng tản nhiệt), chân 3 là OUT. Ngược lại, trên 7912 , chân 1 là GND, chân 2 là IN (nối với lưng tản nhiệt), chân 3 là OUT. Nếu bắt chung 7812 và 7912 lên cùng một miếng nhôm tản nhiệt mà không lót phim cách điện mica/silpad, đường −V IN sẽ chập thẳng vào GND . Bảo vệ ngược cực & Latch-up nguồn đôi Khi dù

</div>
