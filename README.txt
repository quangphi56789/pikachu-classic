# Pikachu Classic - game nối hình cho iPhone

## Chạy thử
Mở `index.html` bằng trình duyệt để thử trên máy tính. Trên iPhone, để cài như web app và dùng offline, cần đưa toàn bộ thư mục lên một hosting HTTPS (ví dụ GitHub Pages).

## Cài trên iPhone
1. Đưa các file trong thư mục này lên một repository GitHub.
2. Vào Settings của repository → Pages → Deploy from a branch → chọn `main` và `/ (root)`.
3. Mở đường dẫn GitHub Pages bằng Safari trên iPhone.
4. Chạm nút Chia sẻ → Add to Home Screen → bật Open as Web App (nếu có) → Add.
5. Mở Pikachu từ biểu tượng ngoài màn hình chính. Mở lần đầu khi có mạng để tải sprite; service worker sẽ lưu các file và hình đã định sẵn để chơi offline sau đó.

## Ghi chú
- Game có luật nối tối đa 3 đoạn thẳng, gợi ý, đảo hình, tạm dừng, tính điểm và tăng màn.
- Hình Pokémon pixel được tải từ kho sprite công khai của PokeAPI. Đây là bản fan-made cá nhân, không phải sản phẩm chính thức hay được Nintendo/The Pokémon Company bảo trợ.
- Không có quảng cáo, theo dõi, đăng nhập hay mua hàng trong game.
