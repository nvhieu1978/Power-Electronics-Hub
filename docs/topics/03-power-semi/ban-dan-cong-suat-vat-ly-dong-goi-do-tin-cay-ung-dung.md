---
title: "Bán Dẫn Công Suất — Vật Lý, Đóng Gói, Độ Tin Cậy & Ứng Dụng"
description: "Tài liệu phân tích trực quan dành cho kỹ sư điện tử công suất, thiết kế mạch và kỹ sư đóng gói chip. Hệ thống hóa từ nguyên lý tiếp giáp pn, sự dịch chuyển sang vật liệu Wide-Bandg..."
layout: doc
aside: false
pageClass: html-viewer-page
---

<HtmlViewer
  src="/topics/03-power-semi/C%E1%BB%95ng_tra_c%E1%BB%A9u___T%C6%B0%C6%A1ng_t%C3%A1c_B%C3%A1n_d%E1%BA%ABn_C%C3%B4ng_su%E1%BA%A5t_(Giao_di%E1%BB%87n_S%C3%A1ng.html"
  title="Bán Dẫn Công Suất — Vật Lý, Đóng Gói, Độ Tin Cậy & Ứng Dụng"
  topic="Bán Dẫn & Linh Kiện Công Suất"
  topicLink="/topics/03-power-semi/"
  typeLabel="Tra cứu tương tác"
  typeKey="interactive"
  filename="Cổng_tra_cứu___Tương_tác_Bán_dẫn_Công_suất_(Giao_diện_Sáng.html"
  :sizeKB="179"
/>

<!-- Nội dung phục vụ tìm kiếm toàn văn (Minisearch) -->
<div class="sr-only-search-index" aria-hidden="true">

## Bán Dẫn Công Suất — Vật Lý, Đóng Gói, Độ Tin Cậy & Ứng Dụng

Tài liệu phân tích trực quan dành cho kỹ sư điện tử công suất, thiết kế mạch và kỹ sư đóng gói chip. Hệ thống hóa từ nguyên lý tiếp giáp pn, sự dịch chuyển sang vật liệu Wide-Bandg...

### Linh Kiện Bán Dẫn Công Suất : Vật Lý, Đóng Gói, Độ Tin Cậy & Ứng Dụng
### Cấu trúc bán dẫn công suất & Bước nhảy từ Silicon sang SiC / GaN
### Sơ đồ mặt cắt cấu trúc linh kiện tương tác
### So sánh vật liệu: Si vs. 4H-SiC vs. GaN
### Bộ lọc & Ma trận lựa chọn linh kiện công suất
### Sơ đồ phân rã cấu trúc Module & Đặc tính vật liệu nền DBC
### Phẫu thuật cấu trúc đóng gói theo từng lớp (Interactive Stackup Explorer)
### Đánh đổi Vật liệu Cách điện & Hệ số Giãn nở nhiệt (CTE)
### Phân tích Phần tử Ký sinh (R par , L par , C par )
### Tính toán Tổn hao, Nhiệt độ Tiếp giáp Ảo T vj & Trở kháng Nhiệt Quá độ Z th (t)
### Bộ tính Tổn hao Công suất & Nhiệt độ T vj
### Đáp ứng Trở kháng Nhiệt Quá độ Z th,jh (t)
### Giới hạn phá hủy bán dẫn, Bức xạ vũ trụ (SEB/SEGR) & Mô hình Power Cycling
### Đường cong Tuổi thọ Chu kỳ Công suất (Mô hình CIPS 08 vs. LESIT)
### Trình dự báo Tuổi thọ N f & Quy tắc Miner
### Thiết kế mạch lái Gate Driver & Các Topo Bộ biến đổi Xung (SMPS)
### Thông số thiết kế Gate Driver theo công nghệ khóa
### Khảo sát tương tác các Topo Nguồn xung thông dụng
### Từ điển Chuyên ngành, Bảng Công thức Then chốt & Mini-Quiz
### Từ điển Thuật ngữ & Công thức Then chốt
### Mini-Quiz Kỹ sư Bán dẫn Công suất

CỔNG TRA CỨU KỸ THUẬT & MÔ PHỎNG BÁN DẪN CÔNG SUẤT Linh Kiện Bán Dẫn Công Suất : Vật Lý, Đóng Gói, Độ Tin Cậy & Ứng Dụng Tài liệu phân tích trực quan dành cho kỹ sư điện tử công suất, thiết kế mạch và kỹ sư đóng gói chip. Hệ thống hóa từ nguyên lý tiếp giáp pn, sự dịch chuyển sang vật liệu Wide-Bandgap (SiC, GaN), cấu trúc tản nhiệt mô-đun, cơ chế hỏng hóc – tia vũ trụ đến thiết kế Gate Driver và bộ biến đổi xung. Mật độ thông lượng nhiệt 1.23–3.7 MW/m² Mật độ nhiệt thoát ra trên 1 cm² chip IGBT (cao hơn bếp điện dân dụng >10 lần). Trường đánh thủng E c 2,000–3,000 kV/cm SiC và GaN cao gấp ~10 lần Silicon (150–300 kV/cm), cho phép lớp drift mỏng hơn 10×. Tuổi thọ Power Cycling >3 × 10⁶ chu kỳ Công nghệ thiêu kết bạc (Ag Sintering) SKiN tăng độ bền gấp 40 lần so với hàn thiếc chuẩn. Ổn định tia vũ trụ GaN <1 FIT/cm² Vùng điện trường cao dày chỉ ~200 nm (giảm thể tích bia 100× so với SiC) giúp giảm lỗi SEB. 01. Vật lý & So sánh Si / SiC / GaN 02. Đóng gói & Ký sinh Module 03. Tính toán Nhiệt & Mạng Z th 04. Hỏng hóc, Tia vũ trụ & Tuổi thọ 05. Gate Driver & Topo Nguồn xung 06. Thuật ngữ, Công thức & Quiz CHƯƠNG 01 · VẬT LÝ LINH KIỆN & VẬT LIỆU WIDE-BANDGAP Cấu trúc bán dẫn công suất & Bước nhảy từ Silicon sang SiC / GaN Khám phá cơ chế dẫn dòng lưỡng cực (bipolar plasma modulation) và đơn cực (unipolar 2DEG / channel), đồng thời lọc chọn linh kiện theo dải điện áp và tần số chuyển mạch. Sơ đồ mặt cắt cấu trúc linh kiện tương tác Lưỡng cực (Bipolar) pin-Diode Si Power MOSFET IGBT (FS/NPT) 4H-SiC MOSFET AlGaN/GaN HEMT So sánh vật liệu: Si vs. 4H-SiC vs. GaN Biểu đồ cột chuẩn hóa Radar đa trục Thông số vật lý trích xuất từ Phụ lục F và Chương 11, 12, 17 của Semiconductor Power Devices . Thông số vật lý Si 4H-SiC GaN Độ rộng vùng cấm E g (eV) 1.12 3.26 3.40 Trường đánh thủng E c (kV/cm) 150–300 2,000–3,000 3,000 Hằng số điện môi ε r 11.7 9.66 9.5 Độ dày vùng điện trường cao (1.2 kV) ~100 µm ~10 µm ~0.2 µm (lateral) Nhiệt độ nội tại T int (lý thuyết) ~200 °C ~1,300 °C >1,000 °C Bộ lọc & Ma trận lựa chọn linh kiện công suất Lọc theo dải điện áp khóa, tần số đóng cắt và yêu cầu ưu tiên để xác định công nghệ linh kiện tối ưu. Hiển thị 6/6 họ linh kiện Dải điện áp khóa (V BD / V CES ) Tất cả dải điện áp (30 V – 12 kV) Điện áp thấp (&le; 200 V) Trung áp phổ thông (600 – 650 V) Cao áp công nghiệp & EV (1,200 – 1,700 V) Siêu cao áp & HVDC (3.3 – 12 kV) Dải tần số chuyển mạch (f sw ) Tất cả tần số (50 Hz – >1 MHz) Tần số thấp (< 5 kHz) Tần số trung bình (5 – 50 kHz) Tần số cao (50 – 300 kHz) Siêu cao tần (> 300 kHz – MHz) Ưu tiên thiết kế chính Cân bằng tổng thể Tổn hao dẫn thấp ở dòng cực lớn Tổn hao chuyển mạch cực thấp / Q g nhỏ Chịu ngắn mạch & độ bền công nghiệp Đặt lại bộ lọc Họ linh kiện Loại dẫn Dải điện áp Tần số tối ưu Đặc trưng tổn hao & Ký sinh Độ bền & Đóng gói tiêu biểu CHƯƠNG 02 · CÔNG NGHỆ ĐÓNG GÓI & PHẦN TỬ KÝ SINH Sơ đồ phân rã cấu trúc Module & Đặc tính vật liệu nền DBC Đóng gói bán dẫn công suất giải quyết đồng thời 4 bài toán: dẫn nhiệt mật độ cao, cách điện >5–12 kV, triệt tiêu ứng suất giãn nở nhiệt (CTE mismatch) và giảm thiểu cảm kháng ký sinh L σ . Phẫu thuật cấu trúc đóng gói theo từng lớp (Interactive Stackup Explorer) Module Đế đồng chuẩn Module Không đế (SKiiP) IGBT Press-pack (LTS) GaN ECP / DirectFET Chọn một lớp để kiểm tra thông số nhiệt-cơ-điện: Đánh đổi Vật liệu Cách điện & Hệ số Giãn nở nhiệt (CTE) Sự chênh lệch CTE giữa Silicon (2.6 ppm/K) và Đồng (17.5 ppm/K) gây nứt mỏi lớp hàn. Gốm Al 2 O 3 , AlN hay Si 3 N 4 đóng vai trò cầu nối trung gian và cách điện. Vật liệu (Bảng 13.3) Dày chuẩn (µm) Truyền nhiệt (W/K·cm²) C/A (pF/cm²) V BD (kV) Al 2 O 3 (Phổ biến nhất) 381 6.3 22.8 5.7 AlN (Cao áp >3 kV) 635 28.3 12.5 12.7 Si 3 N 4 (Bền uốn, Xe điện) 318 28.3 25.6 4.5 BeO (Độc hại - ngừng dùng) 635 39.4 11.8 6.4 Polyimide (Kapton foil) 25 1.5 138.1 7.3 Phân tích Phần tử Ký sinh (R par , L par , C par ) Ở tần số chuyển mạch cao (SiC/GaN) hoặc dòng cực lớn, phần tử ký sinh trong chân dẫn, dây nối (bond wire) và đế DBC quyết định sụt áp, quá áp khóa và dao động cộng hưởng LC. Ví dụ thực tế (Infineon FZ3600R12KE3 — 1200 V / 3600 A): Điện trở ký sinh vỏ module là 0.12 mΩ . Tại dòng định mức 3600 A, sụt áp trên vỏ đạt 0.43 V — chiếm tới ~20% tổng sụt áp trạng thái dẫn (1.7 V)! Với gói TO-247, chân dẫn 0.5 mm² dẫn 50 A tỏa nhiệt 0.85 W gần ngưỡng chảy thiếc; gói Super-247 tăng dòng thêm 16%, còn DirectFET/CanPack loại bỏ hoàn toàn bond wire. Tính nhanh Quá áp khóa do cảm kháng ký sinh L σ $$V_{\text{peak}} = V_{DC} + L_{\sigma} \cdot \left|\frac{di}{dt}\right|$$ Điện áp DC-Link V DC (V) Cảm kháng mạch vòng L σ (nH) Tốc độ cắt dòng di/dt (A/µs) Quá áp cảm kháng ΔV: +150 V Đỉnh áp V peak : 950 V An toàn với khóa 1200 V Điện dung ký sinh C iso & Dao động: Lớp polyimide 25 µm có điện dung riêng tới 138.1 pF/cm² (cao gấp 11× so với AlN), tạo đường dẫn nhiễu chế độ chung (CM EMI) qua tản nhiệt. Thiết kế phase-leg hiện đại như LinPak hay SKiN giảm L σ xuống dưới 10 nH để khai thác tốc độ cắt của SiC/GaN. CHƯƠNG 03 · MÔ HÌNH TRUYỀN NHIỆT & CÔNG CỤ TÍNH NHANH Tính toán Tổn hao, Nhiệt độ Tiếp giáp Ảo T vj & Trở kháng Nhiệt Quá độ Z th (t) Sử dụng phép tương tự nhiệt–điện (R th ↔ R, C th ↔ C, P v ↔ I, ΔT ↔ V) và hàm xấp xỉ thực nghiệm cho module DBC để đánh giá biên độ nhiệt an toàn. Bộ tính Tổn hao Công suất & Nhiệt độ T vj Mẫu BSM50GB120DLC EV SiC 800V GaN 650V 300kHz $$P_v = P_{\text{cond}} + P_{\text{on}} + P_{\text{off}} = d \cdot I_F \cdot V_C + f_{\text{sw}} \cdot (E_{\text{on}} + E_{\text{off}}) \qquad T_{vj} = T_{\text{heatsink}} + P_v \cdot R_{th,jh}$$ Dòng tải I F / I C (A) Sụt áp dẫn V C (V) Hệ số chu kỳ d (Duty Cycle) Tần số chuyển mạch f sw (kHz) Năng lượng chuyển mạch E on +E off (mWs) Diện tích chip A (mm²) Cấu trúc đế & cách điện DBC Module Al₂O₃ 0.635mm + Baseplate Cu Không đế (SKiiP) Al₂O₃ 0.635mm (Hình 13.27) Hiệu suất cao AlN + Thiêu kết Ag Nhiệt độ tản nhiệt T heatsink (°C) Tổng tổn hao P v 123.0 W Dẫn: 60.0 W · Đóng cắt: 63.0 W Mật độ thông lượng nhiệt 1.23 MW/m² 123.

</div>
