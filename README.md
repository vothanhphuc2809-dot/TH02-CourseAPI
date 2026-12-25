# TH02 - COURSE API

## 1. Giới thiệu

Xây dựng ứng dụng React Native sử dụng REST API để tải và hiển thị danh sách khóa học.

Ứng dụng sử dụng các Hook của React để quản lý dữ liệu, trạng thái và xử lý lỗi kết nối mạng.

**Mục tiêu:**
- Đọc dữ liệu JSON từ REST API.
- Sử dụng useState và useEffect.
- Hiển thị danh sách dữ liệu từ API.
- Xây dựng trạng thái Loading, Success và Error.
- Tìm kiếm khóa học theo từ khóa.
- Hỗ trợ tải lại dữ liệu khi cần thiết.

## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- REST API
- JSON
- React Hooks (useState, useEffect, useCallback)

## 3. Cấu trúc thư mục

```text
TH02-CourseAPI/
├── api/
│   └── coursesApi.js
├── assets/
├── components/
│   ├── CourseCard.js
│   ├── SearchBar.js
│   ├── Loading.js
│   └── ErrorMessage.js
├── images/
├── App.js
├── package.json
└── README.md
```

## 4. Chức năng ứng dụng

### 4.1. Tải dữ liệu từ REST API

Ứng dụng gọi API để lấy danh sách dữ liệu JSON và hiển thị lên màn hình.

### 4.2. Quản lý trạng thái

- Loading: Hiển thị khi đang tải dữ liệu.
- Success: Thông báo tải dữ liệu thành công.
- Error: Hiển thị thông báo khi không thể kết nối máy chủ.

### 4.3. Tìm kiếm khóa học

Người dùng nhập từ khóa vào thanh tìm kiếm. Ứng dụng lọc dữ liệu theo tiêu đề và nội dung khóa học.

### 4.4. Làm mới dữ liệu

Người dùng nhấn nút "Làm mới dữ liệu" để gọi API và tải lại danh sách.

## 5. Hướng dẫn cài đặt và chạy ứng dụng

**Bước 1:** Cài đặt Node.js và Expo.

**Bước 2:** Clone repository:

```bash
git clone https://github.com/USERNAME/TH02-CourseAPI.git
```

**Bước 3:** Di chuyển vào thư mục dự án:

```bash
cd TH02-CourseAPI
```

**Bước 4:** Cài đặt thư viện:

```bash
npm install
```

**Bước 5:** Khởi chạy ứng dụng:

```bash
npx expo start
```

**Bước 6:** Mở Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

## 6. Hướng dẫn kiểm thử

### Trường hợp 1: Kiểm tra tải dữ liệu thành công

1. Kết nối Internet.
2. Mở ứng dụng.
3. Chờ ứng dụng gọi REST API.
4. Kiểm tra danh sách khóa học được hiển thị.
5. Kiểm tra thông báo tải dữ liệu thành công và số lượng kết quả.

**Kết quả mong đợi:** Hiển thị danh sách dữ liệu từ API.

<img width="735" height="686" alt="image" src="https://github.com/user-attachments/assets/befd28de-b6cf-44f4-86ba-41c758d9c750" />


### Trường hợp 2: Kiểm tra chức năng tìm kiếm

1. Nhập tên khóa học vào thanh tìm kiếm.
2. Quan sát danh sách kết quả.
3. Thay đổi từ khóa tìm kiếm.

**Kết quả mong đợi:** Danh sách được lọc theo từ khóa nhập vào.

<img width="741" height="655" alt="image" src="https://github.com/user-attachments/assets/375d610d-17ce-4ba7-9bca-fa03098b6020" />


### Trường hợp 3: Kiểm tra trạng thái Loading

1. Khởi động ứng dụng hoặc nhấn nút làm mới.
2. Quan sát trạng thái trong lúc ứng dụng tải dữ liệu.

**Kết quả mong đợi:** Hiển thị giao diện đang tải dữ liệu.

<img width="331" height="648" alt="image" src="https://github.com/user-attachments/assets/267ce988-4255-4e6f-924c-24e1685c5748" />


### Trường hợp 4: Kiểm tra lỗi khi mất mạng

1. Tắt Wi-Fi hoặc ngắt kết nối Internet.
2. Mở lại ứng dụng hoặc thực hiện tải dữ liệu.
3. Quan sát thông báo lỗi kết nối.

**Kết quả mong đợi:** Ứng dụng hiển thị thông báo không thể kết nối máy chủ.

<img width="334" height="655" alt="image" src="https://github.com/user-attachments/assets/7838433d-792a-4a37-8d88-48131850e995" />


### Trường hợp 5: Kiểm tra tải lại sau khi có mạng

1. Bật lại kết nối Internet.
2. Nhấn nút thử lại trên thông báo lỗi.
3. Chờ ứng dụng gọi API.

**Kết quả mong đợi:** Ứng dụng tải dữ liệu thành công và hiển thị danh sách khóa học trở lại.

## 7. Hình ảnh minh chứng

- 01-giao-dien.png:

<img width="610" height="655" alt="image" src="https://github.com/user-attachments/assets/8cff2dc7-e707-4a3c-9a92-8415305df412" />

  
- 02-tai-du-lieu.png:

<img width="735" height="686" alt="image" src="https://github.com/user-attachments/assets/befd28de-b6cf-44f4-86ba-41c758d9c750" />

- 03-tim-kiem.png: Chức năng tìm kiếm.

<img width="741" height="655" alt="image" src="https://github.com/user-attachments/assets/375d610d-17ce-4ba7-9bca-fa03098b6020" />


- 04-loading.png: Trạng thái đang tải.

<img width="331" height="648" alt="image" src="https://github.com/user-attachments/assets/e35e0de1-969d-4ec6-9a0a-65d10be42bd3" />

- 05-loi-ket-noi.png: Trạng thái lỗi khi mất mạng.

<img width="334" height="655" alt="image" src="https://github.com/user-attachments/assets/89670da7-d403-4558-a16c-7bac2e72e6af" />

## 8. Liên kết dự án

- GitHub: https://github.com/vothanhphuc2809-dot/TH02-CourseAPI
- Expo Snack: https://snack.expo.dev/@thanhphuc79/th02-courseapi

## 9. Kết luận

Qua bài thực hành TH02, em đã xây dựng được ứng dụng React Native kết nối REST API, đọc dữ liệu JSON, quản lý trạng thái bằng useState và useEffect, tìm kiếm dữ liệu và xử lý lỗi kết nối mạng.

Ứng dụng đáp ứng các chức năng cơ bản theo yêu cầu bài thực hành.
