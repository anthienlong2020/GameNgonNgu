# TroChoiNgonNgu – Trò Chơi Ngôn Ngữ (bản web)

Chơi online (công khai): https://anthienlong2020.github.io/game-ngon-ngu/ – GitHub: https://github.com/anthienlong2020/game-ngon-ngu (code để phẳng ở gốc, nhánh main)
Trên máy: mở `index.html` bằng trình duyệt bất kỳ. 1 file, không cần mạng.
(Tên cũ: GiaoTiepMoiNgay – nay "Giao tiếp mỗi ngày" là chế độ 1 trong game.)

## Cấu trúc game
Màn chính → chọn **tiếng mẹ đẻ** (Tiếng Việt hoặc English) → chọn **tiếng muốn học** (Anh, Nhật, Hoa; không học lại tiếng mẹ đẻ) → chọn **chế độ**:
1. 💬 Giao tiếp mỗi ngày – 150 câu, 10 chủ đề × 15 câu (xong = thuộc 120 câu).
2. 🗨️ Hội thoại ngắn – 10 hội thoại ghép từ các câu ở chế độ 1; đến lượt mình thì chọn câu nên nói (xong = 8 bài).
3. ⌨️ Gõ lại câu – xem nghĩa/nghe rồi gõ; Nhật gõ chữ Nhật hoặc Romaji, Hoa gõ chữ Hoa hoặc Pinyin không dấu (xong = 120 câu).
4. 🎙️ Nói theo – nhận giọng nói của trình duyệt, giống ≥70% là đạt (xong = 120 câu). Cần micro, tốt nhất Chrome; máy không hỗ trợ thì có nút "Tôi đã nói".
5. 🖼️ Từ vựng theo chủ đề – 60 từ có hình (6 nhóm × 10), nối hình với từ (xong = 48 từ).
6. ⚡ Nghe nhanh – đọc nhanh, nghe lại 1 lần, 12 giây chọn nghĩa (xong = 120 câu).
Luật mở khóa: xong 80% chế độ trước mới mở chế độ sau ("Hoàn thành chế độ trước để vào chế độ này").
**Admin:** đặt biệt danh `LongOK` trong hồ sơ → mở hết chế độ để kiểm tra (hiện 👑 Admin). Lưu ý: ai gõ đúng tên này cũng được mở, đủ dùng để test.

## Chế độ 1 – Giao tiếp mỗi ngày
- Mỗi chủ đề: 📖 Học thẻ câu, 🧩 Ghép câu (bong bóng), 🎯 Chọn nghĩa, 🎧 Nghe hiểu. Ôn tập: 🔁 câu hay sai, 🎲 trộn chủ đề. Tiếng Nhật thêm bảng Hiragana/Katakana (bộ chữ SVG).
- Mỗi câu có: Việt – Anh – Nhật + Romaji – Hoa (giản thể) + Pinyin. Nghĩa và giao diện theo tiếng mẹ đẻ.
- Sao ★, XP, cấp, chuỗi ngày 🔥; "đã thuộc" = đúng ≥2 lần.

## Dùng lại từ NhanhTayLeMat
Bộ chữ SVG (GLYPH, phần Kana), hồ sơ người chơi, khung song ngữ VI/EN (hàm T), giao diện trời xanh, toàn màn hình, nút ⭐ Cài app (PWA), logo LongOK.

## File
- `index.html` – BẢN CHẠY (đã ghép sẵn).
- `modes_data.js` – HỘI THOẠI (ghép từ mã câu) + TỪ VỰNG có hình (mẫu: [hình, Việt, Anh, Nhật, Romaji, Hoa, Pinyin]).
- `data.js` – BỘ CÂU (mẫu: [Việt, Anh, Nhật có dấu cách chia mảnh, Romaji, Hoa có dấu cách chia mảnh, Pinyin]).
- `logic.js` – logic thuần · `glyph_kana.js` – chữ SVG Kana + Romaji · `ui.html` – giao diện · `logo.txt` – logo.
- `build.js` – `node build.js .` → `index.html`.
- `test_logic.js` – `node test_logic.js ./logic.js ./data.js ./modes_data.js` (phải ALL PASS) · `test_ui.py` – chạy thử bằng Playwright + Chrome.
- `sw.js`, `manifest.webmanifest`, `icons/` – cài app, chơi khi mất mạng.

## Lưu ý
- Giọng đọc dùng giọng có sẵn trong máy (miễn phí). Thiếu giọng: Cài đặt máy → Ngôn ngữ → thêm ngôn ngữ đó, hoặc dùng Chrome.
- Tiến độ lưu trong trình duyệt của từng máy.
- Sửa code xong: đồng bộ lên Drive VÀ đẩy lên repo game-ngon-ngu.
