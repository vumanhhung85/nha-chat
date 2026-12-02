# Nhà Mình — giao diện

App nhắn tin gia đình (PWA): nhóm chung + chat riêng, ảnh/tệp/ghi âm, giao bài tập, báo Telegram cho bố mẹ.

- Web: `https://nha.vmh.io.vn` (GitHub Pages, nhánh `main`, thư mục gốc)
- API: Cloudflare Worker `nha-chat-api` — code ở repo riêng (private) `nha-chat-worker`
- Địa chỉ API khai ở `DEFAULT_API` trong `index.html`
- Tin mới đến tức thì qua WebSocket (có đồng bộ định kỳ dự phòng); thông báo đẩy khi tắt app: Cài đặt → 🔔 Thông báo (Android, iPad iPadOS 16.4+ sau khi Thêm vào MH chính; iPad Air 2 không hỗ trợ)

- Tab **🎮 Trò chơi**: danh sách trò chơi (`GAMES` trong `index.html`), bấm vào thì mở trò chơi trong khung bên phải (màn hẹp: toàn màn hình). Mỗi trò là 1 file độc lập trong `games/` nhúng bằng iframe, nhận `?u=<mã thành viên>` để lưu sao/tiến độ riêng từng người trên máy. Hiện có `games/anzan.html`: 🦉 Học bàn tính (10 bài + luyện tập) và ⚡ Tính nhẩm siêu tốc (9 cấp). Thêm trò mới: thêm file vào `games/`, thêm 1 dòng vào `GAMES`, thêm file vào `SHELL` trong `sw.js` (để mở được khi mất mạng) và tăng `CACHE`.

Viết theo chuẩn Safari 15 (iPad Air 2): không dùng `.at()`, `structuredClone`, `<dialog>`, `:has()`, `dvh`, `crypto.randomUUID`.

Khi sửa cả Worker và giao diện: **Worker deploy xong trước**, rồi mới cập nhật `index.html`.
