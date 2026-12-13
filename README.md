# GiaoTiepMoiNgay – Game học câu giao tiếp Anh–Nhật (bản web)

Chơi online: https://anthienlong2020.github.io/game-ngon-ngu/
Trên máy: mở `index.html` bằng trình duyệt bất kỳ (máy tính, điện thoại). 1 file, không cần mạng.

## Nội dung
- 150 câu giao tiếp hằng ngày, 10 chủ đề × 15 câu: Chào hỏi, Giới thiệu bản thân, Cảm ơn & xin lỗi, Ăn uống, Mua sắm, Hỏi đường & đi lại, Thời gian & hẹn gặp, Ở nhà & sinh hoạt, Công việc & học tập, Sức khỏe & cảm xúc.
- Mỗi câu có: tiếng Việt – tiếng Anh – tiếng Nhật – Romaji. Học tiếng Anh hoặc tiếng Nhật, nghĩa giải thích bằng tiếng Việt.

## Cách chơi (mỗi chủ đề)
- 📖 Học thẻ câu: xem nghĩa, nghe máy đọc mẫu (có đọc chậm).
- 🧩 Ghép câu: xếp các mảnh bong bóng thành câu đúng (câu ngắn tách từng chữ; chữ Kana vẽ bằng bộ chữ SVG).
- 🎯 Chọn nghĩa: đọc câu, chọn 1 trong 4 nghĩa.
- 🎧 Nghe hiểu: chỉ nghe, chọn câu vừa nghe.
- Ôn tập: 🔁 Ôn câu hay sai, 🎲 Trộn tất cả chủ đề. Riêng tiếng Nhật: bảng chữ Hiragana, Katakana (bộ chữ SVG).
- Sao ★ theo số lỗi, XP, cấp, chuỗi ngày học liên tiếp 🔥, "đã thuộc" = đúng ≥2 lần.

## Dùng lại từ NhanhTayLeMat
- Bộ chữ SVG (GLYPH) – phần Hiragana/Katakana, trong `glyph_kana.js`.
- Hồ sơ người chơi (biệt danh, ảnh đại diện emoji hoặc ảnh riêng).
- Khung song ngữ giao diện VI/EN (hàm T + tự dịch khi giao diện thay đổi). Giao diện EN + học tiếng Nhật thì nghĩa hiện bằng tiếng Anh.
- Giao diện trời xanh mây trắng, kiểu bong bóng, toàn màn hình, cài app (PWA), logo LongOK.

## File
- `index.html` – BẢN CHẠY (đã ghép sẵn).
- `data.js` – BỘ CÂU. Thêm/sửa câu ở đây (mẫu: [Việt, Anh, Nhật có dấu cách chia mảnh, Romaji]).
- `logic.js` – logic thuần (tách mảnh ghép, chấm đúng/sai, chọn câu, sao, chuỗi ngày, cấp).
- `glyph_kana.js` – bộ chữ SVG Kana + bảng Romaji.
- `ui.html` – giao diện (chỗ `/*__DATA__*/`, `/*__GLYPH__*/`, `/*__LOGIC__*/`, `__LOGO__` được chèn khi ghép).
- `logo.txt` – logo LongOK (dạng data URI).
- `build.js` – ghép: `node build.js .` → `index.html`.
- `test_logic.js` – `node test_logic.js ./logic.js ./data.js` (phải in ALL PASS).
- `test_ui.py` – chạy thử giao diện bằng Playwright + Chrome.
- `sw.js`, `manifest.webmanifest`, `icons/` – để cài app, chơi khi mất mạng (cần đưa lên web https).

## Lưu ý
- Giọng đọc dùng giọng có sẵn trong máy/trình duyệt (miễn phí). Thiếu giọng Nhật: Cài đặt máy → Ngôn ngữ → thêm Tiếng Nhật, hoặc dùng Chrome.
- Tiến độ lưu trong trình duyệt của từng máy.
