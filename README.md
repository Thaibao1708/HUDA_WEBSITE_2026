# HUDA Website 2026

Website giới thiệu thương hiệu bia HUDA, viết bằng Next.js và xuất ra trang tĩnh (`output: "export"`).

## Chạy trên máy

```bash
npm install      # chỉ cần lần đầu, hoặc khi package.json thay đổi
npm run dev      # mở http://localhost:3000, lưu file là trang tự cập nhật
```

| Lệnh                | Dùng để                                                       |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Chạy thử khi đang sửa                                         |
| `npm run build`     | Build bản thật vào thư mục `out/` (Vercel cũng chạy lệnh này) |
| `npm run format`    | Tự căn chỉnh lại code cho gọn, đẹp                            |
| `npm run lint`      | Kiểm tra lỗi code                                             |
| `npm run typecheck` | Kiểm tra lỗi kiểu dữ liệu TypeScript                          |
| `npm test`          | Chạy toàn bộ test tự động (Playwright)                        |

## Muốn sửa gì thì mở file nào

### Sửa chữ, dữ liệu: thư mục `content/`

| Muốn sửa                                          | File                       |
| ------------------------------------------------- | -------------------------- |
| Sản phẩm (tên, mô tả, nồng độ, dung tích…)        | `content/products.ts`      |
| Danh sách tin tức (tiêu đề, ngày, danh mục, ảnh)  | `content/news.ts`          |
| Nội dung từng bài viết                            | `content/news-articles.ts` |
| Trang chủ: sản phẩm nổi bật, dấu mốc, ảnh thẻ tin | `content/home.ts`          |
| Trang Về HUDA: lịch sử, giá trị, định vị          | `content/about.ts`         |
| Thông tin liên hệ (điện thoại, địa chỉ, email)    | `content/contact.ts`       |
| Điểm bán và khu vực                               | `content/stores.ts`        |
| Menu đầu trang, các cột liên kết chân trang       | `content/navigation.ts`    |

Tiêu đề và đoạn văn cố định của từng trang vẫn nằm ngay trong `page.tsx` của trang đó, xem bảng dưới.

### Sửa giao diện từng trang: thư mục `app/`

Mỗi thư mục trong `app/` là một đường dẫn trên website. File `page.tsx` là nội dung trang, file `*.module.css` là giao diện của trang đó.

| Đường dẫn                                                | Thư mục                                                                           |
| -------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `/` (Trang chủ)                                          | `app/page.tsx`, `app/page.module.css`                                             |
| `/ve-huda`                                               | `app/ve-huda/`                                                                    |
| `/san-pham`, `/san-pham/<tên>`                           | `app/san-pham/` (chi tiết sản phẩm ở `[slug]/`)                                   |
| `/tin-tuc`, `/tin-tuc/<bài>`                             | `app/tin-tuc/` (trang bài viết ở `[slug]/`)                                       |
| `/tim-diem-ban`                                          | `app/tim-diem-ban/`                                                               |
| `/tim-kiem`                                              | `app/tim-kiem/` (các mục "Câu chuyện" trong kết quả tìm kiếm ở `search-index.ts`) |
| `/lien-he`                                               | `app/lien-he/` (biểu mẫu ở `contact-form.tsx`)                                    |
| `/dieu-khoan`, `/quyen-rieng-tu`, `/uong-co-trach-nhiem` | `app/(legal)/`; chữ nằm trong `page.tsx` của từng trang                           |
| Trang lỗi 404                                            | `app/not-found.tsx`                                                               |

### Phần dùng chung: thư mục `components/`

| Thành phần                           | File                                |
| ------------------------------------ | ----------------------------------- |
| Đầu trang (logo, menu, nút tìm kiếm) | `components/layout/site-header.tsx` |
| Chân trang                           | `components/layout/site-footer.tsx` |
| Hộp xác nhận đủ 18 tuổi              | `components/layout/age-gate.tsx`    |
| Video ở đầu Trang chủ                | `components/ui/hero-video.tsx`      |
| Hiệu ứng trượt lên khi cuộn          | `components/ui/reveal.tsx`          |

### Màu sắc, font, nút bấm dùng chung: `app/globals.css`

Màu chính (`--primary`), font và kiểu nút `.huda-button` được khai báo ở đây. Đổi ở đây thì cả website đổi theo.

### Ảnh, video, font: thư mục `public/`

File `public/images/abc.webp` được gọi trong code bằng đường dẫn `/images/abc.webp`. Muốn thay ảnh thì ghi đè file cùng tên.

## Đưa lên mạng

Nhánh `main` được nối với Vercel: mỗi lần push lên `main`, website tự build và cập nhật. Muốn thử thay đổi lớn mà không ảnh hưởng trang chính, hãy push lên một nhánh khác; Vercel sẽ tạo một link xem trước riêng cho nhánh đó.
