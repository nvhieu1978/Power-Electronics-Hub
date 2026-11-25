---
title: "CJ92340 — Công cụ tính toán & lựa chọn linh kiện Buck Converter"
description: "Mô hình thiết kế nguồn hạ áp đồng bộ dựa trên datasheet kỹ thuật CJ92340 (JSCJ): kiểm tra biên an toàn đóng cắt, chọn cuộn cảm, tụ lọc, mạng hồi tiếp E96 1% và đánh giá tổn hao nhi..."
layout: doc
aside: false
pageClass: html-viewer-page
---

<HtmlViewer
  src="/topics/02-smps-buck/C%C3%B4ng_c%E1%BB%A5_t%C3%ADnh_to%C3%A1n_Buck_Converter_CJ92340.html"
  title="CJ92340 — Công cụ tính toán & lựa chọn linh kiện Buck Converter"
  topic="Nguồn Xung & Chuyển Mạch (SMPS)"
  topicLink="/topics/02-smps-buck/"
  typeLabel="Công cụ tính toán"
  typeKey="tool"
  filename="Công_cụ_tính_toán_Buck_Converter_CJ92340.html"
  :sizeKB="103"
/>

<!-- Nội dung phục vụ tìm kiếm toàn văn (Minisearch) -->
<div class="sr-only-search-index" aria-hidden="true">

## CJ92340 — Công cụ tính toán & lựa chọn linh kiện Buck Converter

Mô hình thiết kế nguồn hạ áp đồng bộ dựa trên datasheet kỹ thuật CJ92340 (JSCJ): kiểm tra biên an toàn đóng cắt, chọn cuộn cảm, tụ lọc, mạng hồi tiếp E96 1% và đánh giá tổn hao nhi...

### CJ92340 Công cụ tính toán & lựa chọn linh kiện Buck
### 1. Thông số nguồn đầu vào
### Thông số IC CJ92340 trích xuất
### 2. Sơ đồ mạch tham khảo & giá trị linh kiện tức thời
### 3. Kiểm tra chế độ hoạt động (Operating Check)
### 4. Tính toán & lựa chọn linh kiện
### Cuộn cảm (Inductor — L1)
### Tụ lọc đầu vào (C_in)
### Tụ lọc đầu ra (C_out)
### Hồi tiếp E96 (1%) & Mạch phụ trợ
### 5. Phân tích công suất tổn hao & tản nhiệt IC
### 6. Bảng BOM linh kiện tóm tắt

Synchronous Buck · ESOP8 4.5V–30V · 4A · 350kHz COT CJ92340 Công cụ tính toán & lựa chọn linh kiện Buck Mô hình thiết kế nguồn hạ áp đồng bộ dựa trên datasheet kỹ thuật CJ92340 (JSCJ): kiểm tra biên an toàn đóng cắt, chọn cuộn cảm, tụ lọc, mạng hồi tiếp E96 1% và đánh giá tổn hao nhiệt thực tế. Khôi phục mặc định Cấu hình mẫu theo Datasheet (Bảng 1 & Mục 9.1) 5.0V / 4A (Mặc định) 3.3V / 4A 2.5V / 4A 1.8V / 4A 1.2V / 4A 0.8V / 4A 24V → 5V / 3A 1. Thông số nguồn đầu vào Real-time Vin_min V Vin_nom V Vin_max V Dải hoạt động khuyến nghị CJ92340: 4.5 V – 30.0 V (UVLO bật 4.28 V / ngắt 3.9 V). Điện áp ra Vout V 0.8 V – min(0.98×Vin_min, 25 V) Dòng tải Iout_max A Liên tục tối đa: 4.0 A Tần số chuyển mạch f_sw kHz Khóa theo tần số cố định của IC (350 kHz) Hệ số gợn dòng cuộn cảm K_ind (ΔI_L / Iout) % Khuyến nghị kỹ thuật: 20%–40% (Datasheet Mục 9.3 cho phép 30%–60%). Gợn áp ra tối đa ΔV_out mV Độ gợn đỉnh-đỉnh cho phép Gợn áp vào ΔV_in mV Dùng tính tụ Cin tối thiểu Nhiệt độ môi trường tối đa T_a °C Mặc định công nghiệp: 40 °C (Dải IC: -40 ~ 125 °C). Thông số IC CJ92340 trích xuất Datasheet Kiến trúc Synchronous Buck (COT) R_DS(on) HS / LS 85 mΩ / 55 mΩ Điện áp tham chiếu V_FB 0.798 V (786–810 mV) Tần số nội f_sw 350 kHz t_on_min / t_off_min 60 ns / 150 ns D_max tối đa 98% Giới hạn dòng đáy I_valley 4.5 A (typ) Dòng tĩnh I_Q / Soft-start 185 µA / 2.4 ms Trở nhiệt R_θJA (Demo 2L) 45 °C/W T_Jmax / Ngắt nhiệt OTP 150 °C / 160 °C Thông số hợp lệ theo giới hạn khuyến nghị CJ92340 Kết luận chế độ ĐẠT CHUẨN t_on_min & D_max trong vùng an toàn Cuộn cảm L1 chọn 10 µH I_peak 4.43 A · I_sat ≥ 5.54 A Cầu chia áp E96 (1%) 147k / 28.0k Vout thực: 4.988 V (-0.25%) Nhiệt độ mối nối T_j 103.5 °C P_diss: 1.41 W (T_a = 40 °C) 2. Sơ đồ mạch tham khảo & giá trị linh kiện tức thời ESOP8 Pinout 3. Kiểm tra chế độ hoạt động (Operating Check) Duty · t_on_min · CCM/DCM D_min (tại Vin_max) 20.8% t_on = 595 ns ≥ 60 ns D_nom (tại Vin_nom) 41.7% T_sw = 2857 ns D_max (tại Vin_min) 62.5% t_off = 1071 ns ≥ 150 ns Dòng ranh giới CCM/DCM 0.43 A I_crit = ΔI_L / 2 (tại Vin_max) Đang tải phân tích chế độ hoạt động... 4. Tính toán & lựa chọn linh kiện Inductor · Cin · Cout · FB Cuộn cảm (Inductor — L1) OK L tính toán (tại Vin_max) 9.41 µH Giá trị chuẩn đề xuất (L1) 10 µH Gợn dòng thực tế ΔI_L (Vin_max) 1.13 A (28.3%) Gợn dòng thực tế ΔI_L (Vin_nom) 0.83 A (20.8%) Dòng đỉnh I_peak 4.57 A Dòng hiệu dụng I_rms 4.01 A Khuyến nghị I_sat (≥ 1.25 × I_peak) ≥ 5.71 A Chọn cuộn cảm có I_rms định mức ≥ 4.01 A. Do ngưỡng dòng đáy I_valley của CJ92340 là 4.5 A, nên chọn I_sat > 5.5 A để tránh bão hòa lõi khi quá tải/ngắn mạch. Tụ lọc đầu vào (C_in) MLCC X5R/X7R I_Cin_rms (tại Vin_nom) 1.97 A I_Cin_rms xấu nhất (D → 0.5) 2.00 A C_in tối thiểu (theo ΔV_in) 14.29 µF C_in đề xuất (bù suy giảm DC Bias) ≥ 22 µF (2×10µF + 100nF) Điện áp chịu đựng (≥ 1.5 × Vin_max) ≥ 36 V (Chọn 50 V) Dòng vào mạch Buck là dòng xung gián đoạn; tụ gốm MLCC (X5R/X7R) bị suy giảm 30%–50% dung lượng dưới áp DC cao (DC Bias). Đặt tụ sát chân VIN (Pin 2) và GND (Pin 7). Tụ lọc đầu ra (C_out) Low ESR C_out tối thiểu (tụ gốm lý tưởng) 8.07 µF ESR tối đa cho phép 44.2 mΩ C_out thực tế (tính DC Bias ×2) ≥ 44 µF (2×22 µF) Giới hạn tối đa khi Soft-start ≤ 240 µF Điện áp định mức tụ ra ≥ 10 V (MLCC X5R/X7R) Theo Mục 9.5, nếu C_out vượt quá giới hạn Soft-start (t_SS = 2.4 ms), áp ra có thể không đạt ngưỡng trước khi kết thúc khởi động mềm. Datasheet dùng 2×22 µF X5R/X7R (hoặc POSCAP nếu cần C lớn). Hồi tiếp E96 (1%) & Mạch phụ trợ Sai số < 1% R1 / R2 chuẩn E96 tối ưu 147 kΩ / 28.0 kΩ Vout thực tế / Sai số 4.988 V (-0.25%) Tham chiếu Datasheet Bảng 1 169 kΩ / 32.4 kΩ (4.960 V) Tụ Bootstrap C4 (BST–SW) 100 nF (≥ 10 V X7R) Tụ Feed-forward C3 (// R1) 200 pF Điện trở kéo lên EN (R5 → VIN) ≥ 185 kΩ (Chọn 300 kΩ) Các cặp E96 thay thế: ... 5. Phân tích công suất tổn hao & tản nhiệt IC Worst-case: Vin_max & Iout_max Tổng công suất IC cần tỏa nhiệt (P_diss) 1.41 W Dẫn HS-FET Dẫn LS-FET Đóng cắt SW Tĩnh & Gate 1. Tổn hao dẫn HS-FET (85 mΩ) 0.284 W 2. Tổn hao dẫn LS-FET (55 mΩ) 0.699 W 3. Tổn hao đóng cắt P_sw (Công thức chuẩn) 0.420 W 4. Tổn hao tĩnh & kích cổng (I_Q = 185 µA) 0.015 W Hiệu suất ước tính tại Vin_max (chưa tính DCR) 93.4% Hiệu suất tại Vin_nom (gồm DCR cuộn cảm ~30 mΩ) 91.2% Nhiệt độ mối nối dự kiến (T_j) 103.5 °C Biên độ dự phòng +46.5 °C 0°C 85°C (An toàn) 135°C (Cảnh báo) 160°C (OTP) MỨC VÀNG — CẢNH BÁO NÓNG T_j = 103.5 °C. Cần mở rộng vùng đồng (copper pour) tại chân SW/GND/EPAD và thêm mảng thermal via. Tính theo R_θJA = 45 °C/W (bo DEMO 2 lớp 1oz đồng, 63×48 mm, Mục 7.4). T_Jmax = 150 °C; ngắt bảo vệ nhiệt OTP kích hoạt tại 160 °C (tự bật lại ở 130 °C). 6. Bảng BOM linh kiện tóm tắt Sẵn sàng dán Excel / Altium Copy bảng BOM tóm tắt Tải xuống BOM (.csv) Ký hiệu Chức năng Giá trị chọn Định mức đề xuất Loại / Ghi chú Datasheet 7. Danh mục công thức tính toán & trích dẫn Datasheet CJ92340 + Các công thức dưới đây ưu tiên trích trực tiếp từ Datasheet CJ92340 (JSCJ). Các công thức phụ không có sẵn trong tài liệu được tính theo chuẩn mạch Buck và gắn nhãn (Công thức chuẩn) . Chế độ hoạt động · (Công thức chuẩn) D_min = V_out / V_in_max D_max_op = V_out / V_in_min t_on_min_actual = D_min / f_sw (≥ 60 ns, Mục 7.5) t_off_actual = (1 - D_max_op) / f_sw (≥ 150 ns, Mục 7.5) I_crit = ΔI_L / 2 (Ranh giới CCM/DCM) Cuộn cảm L · Datasheet Mục 9.3 L = [V_out × (V_in - V_out)] / (V_in × ΔI_L × f_sw) I_peak = I_out_max + ΔI_L / 2 I_rms = √(I_out_max² + ΔI_L² / 12) (Công thức chuẩn) I_sat ≥ 1.25 × I_peak (khuyến nghị > I_valley 4.5 A) Tụ đầu vào Cin · Datasheet Mục 9.4 I_Cin_rms = I_out × √[(V_out / V_in) × (1 - V_out / V_in)] C_in_min = [I_out / (f_sw × ΔV_in)] × (V_out / V_in) × (1 - V_out / V_in) Trường hợp xấu nhất tại V_in = 2 × V_out: I_Cin_rms = I_out / 2 Tụ đầu ra Cout · Datasheet Mục 9.5 ΔV_out = [V_out / (f_sw × L)] × (1 - V_out / V_in) × [R_ESR + 1 / (8 × f_sw × C_out)] C_out_min (gốm) = ΔI_L / (8 × f_sw × ΔV_out) C_out_max_SS = (I_limit_avg - I_out) × t_SS / V_out (t_SS = 2.4 ms) Cầu ch

</div>
