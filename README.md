# Ô Ly

Trang web học tiếng Anh mỗi ngày cho người Việt: bài học 5 phút, trò chơi luyện từ và sổ từ tự nhắc ôn. Mỗi ngày học, bạn tô kín thêm một ô vở.

**Mở trang:** https://alfredphan.github.io/website-study-english/

## Có gì trong này

- 15 chủ đề từ A1 đến B1, 60 bài học, 180 từ có phiên âm và câu ví dụ, 15 điểm ngữ pháp
- 6 trò chơi: Ô chữ hôm nay, Mưa từ, Nối nhanh, Đúng hay sai, Tai thính (cặp âm dễ nhầm), Nói theo (luyện phát âm bằng micro)
- Sổ từ ôn tập ngắt quãng: từ nhớ tốt được hỏi thưa dần, từ hay quên gặp lại sớm
- Chuỗi ngày học, ngày nghỉ phép, kỷ lục và dấu mốc
- Cài được lên màn hình chính điện thoại và học được khi mất mạng

Tiến độ lưu trong trình duyệt. Để học tiếp trên máy khác, vào **Tiến bộ → Tạo link tiến độ** rồi mở link trên máy kia.

## Chạy trên máy

Mở `index.html` bằng trình duyệt là dùng được, không cần cài đặt gì. Phần nghe và nói chạy tốt nhất trên Chrome hoặc Edge.

## Thêm từ và bài học

Toàn bộ nội dung nằm trong `js/data.js`. Mỗi từ là một dòng:

```
từ|loại|phiên âm|nghĩa|câu ví dụ có chứa từ đó|dịch câu
```

Mỗi chủ đề cần đúng 12 từ và 5 câu ngữ pháp (đáp án đúng viết đầu tiên).

## Mã nguồn

| Tệp | Nội dung |
| --- | --- |
| `js/data.js` | Từ vựng, ngữ pháp, cặp âm, từ cho ô chữ |
| `js/store.js` | Lưu tiến độ, lịch ôn, chuỗi ngày, âm thanh |
| `js/lesson.js` | Bài học và ôn từ |
| `js/games.js` | Các trò chơi |
| `js/app.js` | Các trang và điều hướng |
| `sw.js` | Chạy khi mất mạng |

Phông chữ Lexend dùng theo giấy phép SIL Open Font License (`fonts/OFL.txt`).
