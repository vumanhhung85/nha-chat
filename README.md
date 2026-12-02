# Nhà Mình — giao diện

App nhắn tin gia đình (PWA): nhóm chung + chat riêng, ảnh/tệp/ghi âm, giao bài tập, báo Telegram cho bố mẹ.

- Web: `https://nha.vmh.io.vn` (GitHub Pages, nhánh `main`, thư mục gốc)
- API: Cloudflare Worker `nha-chat-api` — code ở repo riêng (private) `nha-chat-worker`
- Địa chỉ API khai ở `DEFAULT_API` trong `index.html`
- Tin mới đến tức thì qua WebSocket (có đồng bộ định kỳ dự phòng); thông báo đẩy khi tắt app: Cài đặt → 🔔 Thông báo (Android, iPad iPadOS 16.4+ sau khi Thêm vào MH chính; iPad Air 2 không hỗ trợ)

- Tab **🎮 Trò chơi**: danh sách trò chơi (`GAMES` trong `index.html`), bấm vào thì mở trò chơi trong khung bên phải (màn hẹp: toàn màn hình). Mỗi trò là 1 file độc lập trong `games/` nhúng bằng iframe, nhận `?u=<mã thành viên>` để lưu sao/tiến độ riêng từng người trên máy. Hiện có: `anzan.html` (🦉 Học bàn tính, ⚡ Tính nhẩm siêu tốc), `cuuchuong.html` (✖️ Bảng cửu chương, mức theo lớp 2–8), `melung.html` (🧭 Mê cung lập trình: 12 màn + mê cung ngẫu nhiên, có lệnh lặp), `sudoku.html` (🧩 Sudoku 4×4/6×6 hình thú, 9×9 số), `latphinh.html` (🃏 Lật hình tìm cặp, 10 chủ đề, 1–2 người). Các trò mới dùng chung `games/common.css` và `games/common.js` (biến toàn cục `G`: lưu theo `?u=`, âm thanh, pháo giấy). Các trò được nhóm theo `sec` trong `GAMES` / `GAME_SECS`. Thêm trò mới: thêm file vào `games/`, thêm 1 dòng vào `GAMES`, thêm file vào `SHELL` trong `sw.js` (để mở được khi mất mạng) và tăng `CACHE`.

Viết theo chuẩn Safari 15 (iPad Air 2): không dùng `.at()`, `structuredClone`, `<dialog>`, `:has()`, `dvh`, `crypto.randomUUID`.

Khi sửa cả Worker và giao diện: **Worker deploy xong trước**, rồi mới cập nhật `index.html`.
