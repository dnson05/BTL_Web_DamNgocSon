# BÀI TẬP LỚN
## Lập trình Web

| Thông tin | Nội dung |
| --- | --- |
| Họ và tên | Đàm Ngọc Sơn |
| Mã sinh viên | K235480106061 |
| Lớp | K59KMT |
| Học phần | Lập trình Web |
| Giảng viên | Đỗ Duy Cốp |
| Repository | [dnson05/BTL_Web_DamNgocSon](https://github.com/dnson05/BTL_Web_DamNgocSon) |
| Website 1 | [https://web1.damngocson.id.vn](https://web1.damngocson.id.vn/) |
| Website 2 | [https://web2.damngocson.id.vn](https://web2.damngocson.id.vn/) |
| API | [https://web2.damngocson.id.vn/api/thong-ke](https://web2.damngocson.id.vn/api/thong-ke) |

Bài tập lớn gồm hai website, một trang hồ sơ sinh viên và một trang thống kê chi phí. Hai trang được phục vụ bằng Nginx và truy cập qua Cloudflare Tunnel. Trang thống kê lấy dữ liệu từ REST API của Node-RED.

## Bài 1. Dựng máy chủ và triển khai hai website

### 1. Khởi tạo Ubuntu 24.04 trên WSL 2
Môi trường Linux được thiết lập bằng Ubuntu 24.04 trên WSL 2. Các lệnh dưới đây dùng để kiểm tra WSL, cài bản phân phối Ubuntu và mở Ubuntu lần đầu.

```powershell
wsl --version
wsl --list --verbose
wsl --install -d Ubuntu-24.04 --web-download --no-launch
wsl -d Ubuntu-24.04
```

![PowerShell hiển thị phiên bản WSL và Ubuntu-24.04 ở VERSION 2](images/17-kiem-tra-wsl-powershell.png)

Ảnh chụp sau khi chạy `wsl --version` và `wsl --list --verbose`. Ubuntu đã được đăng ký với WSL 2. Trạng thái `Stopped` cho biết Ubuntu chưa mở tại thời điểm kiểm tra.

Lần mở Ubuntu đầu tiên gồm bước tạo tài khoản Linux mặc định và đặt mật khẩu. Các lệnh sau kiểm tra phiên bản hệ điều hành, nhân Linux và thư mục dự án trên ổ D.

```bash
cat /etc/os-release
uname -r
cd /mnt/d/BTL_Web_DamNgocSon
pwd
exit
```

![Lần mở Ubuntu đầu tiên, tạo tài khoản Linux và kiểm tra phiên bản Ubuntu, nhân WSL 2, thư mục dự án cùng tệp docker-compose.yml](images/18-khoi-tao-ubuntu-va-kiem-tra.png)

![Kết quả đối chiếu Ubuntu-24.04 ở VERSION 2, phiên bản Linux và thư mục dự án từ PowerShell](images/08-ubuntu-wsl2.png)

**Kết quả đã kiểm tra.** `wsl --list --verbose` liệt kê `Ubuntu-24.04` với VERSION 2. Bên trong Ubuntu, `/etc/os-release` báo Ubuntu 24.04.5 LTS, `uname -r` trả `6.18.33.2-microsoft-standard-WSL2` và thư mục `/mnt/d/BTL_Web_DamNgocSon` có tệp `docker-compose.yml`.

Docker Desktop dùng backend WSL 2. Các lệnh PowerShell dưới đây dùng để kiểm tra Docker Engine và Docker Compose.

```powershell
docker version
docker compose version
docker run --rm hello-world
```

![PowerShell hiển thị Docker Engine 29.10.1, Compose v5.8.1 và kết quả Hello from Docker](images/19-kiem-tra-docker-hello-world.png)

Ảnh chụp sau khi chạy ba lệnh kiểm tra. Docker đang dùng context `desktop-linux`. Docker Engine báo máy chủ `linux/amd64` và container thử nghiệm hiện dòng `Hello from Docker!`.

Tham khảo [hướng dẫn cài Docker Desktop cho Windows](https://docs.docker.com/desktop/setup/install/windows-install/)

![Nhật ký cài đặt Docker Desktop ghi nhận backend WSL 2 và Installation succeeded](images/14-nhat-ky-cai-docker-desktop.png)

Ảnh lần mở Ubuntu đầu tiên ghi lại bước khởi tạo tài khoản Linux. Ảnh PowerShell bên trên ghi lại nhật ký cài đặt Docker Desktop. Nhật ký ghi Docker Desktop 4.101.0 đã cài thành công với backend WSL 2.

### 2. Cấu hình Docker Compose
Cấu hình của năm dịch vụ nằm trong `docker-compose.yml`. Các mật khẩu MariaDB được lưu trong `.env` trên máy triển khai. Sau khi cấu hình Compose hợp lệ, các container được khởi động và cú pháp Nginx được kiểm tra.

```powershell
Set-Location D:\BTL_Web_DamNgocSon
if (!(Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose exec nginx nginx -t
```

Nginx phục vụ hai website và chuyển yêu cầu API sang Node-RED. MariaDB lưu dữ liệu trong volume `db`, còn phpMyAdmin kết nối tới `mariadb` qua mạng Compose. Dịch vụ cloudflared nằm trong profile `public`, nên có thể chạy thử các dịch vụ nội bộ trước khi bật Tunnel.

![Tệp docker-compose.yml khai báo năm dịch vụ và các biến môi trường](images/06-cau-hinh-docker-compose.png)

![Docker Desktop hiển thị cả năm container của dự án đang chạy](images/03-docker-compose-nam-dich-vu.png)

```yaml
  nginx:
    image: nginx:alpine
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
      - ./web:/srv/web:ro
    depends_on: [node-red]
```

### 3. Kiểm tra cục bộ
Trang hồ sơ chạy ở cổng 8080, trang thống kê ở cổng 8081 và trình soạn thảo Node-RED ở cổng 1880. Để kiểm tra kết nối tới MariaDB, mở phpMyAdmin ở cổng 8082 và đăng nhập bằng tài khoản `btl`. Mật khẩu lấy từ biến `DB_PASSWORD` trong `.env`.

![PowerShell hiển thị Hello from Docker, HTTP 200 ở ba cổng cục bộ, API trả tổng 350000 và MariaDB healthcheck OK](images/10-hello-world-va-localhost.png)

![Kiểm tra phpMyAdmin trả HTTP 200 và truy vấn xác thực MariaDB chọn btl_web bằng tài khoản btl](images/13-kiem-tra-mariadb.png)

Sau khi đăng nhập, cơ sở dữ liệu `btl_web` xuất hiện ở cột trái. Hai website và phpMyAdmin đều trả HTTP 200 khi kiểm tra trên localhost.

### 4. Công khai bằng Cloudflare Tunnel
Hai tên miền phụ dùng chung một Cloudflare Tunnel. Cả `web1.damngocson.id.vn` và `web2.damngocson.id.vn` đều trỏ đến `http://nginx:80`. Nginx dựa vào tên miền trong yêu cầu để chọn thư mục của từng website. Token Tunnel được lưu trong biến `TUNNEL_TOKEN` của tệp `.env`.

```powershell
docker compose --profile public config --quiet
docker compose --profile public up -d
docker compose --profile public ps
docker compose logs --tail 30 cloudflared
curl.exe -fsS https://web1.damngocson.id.vn/
curl.exe -fsS https://web2.damngocson.id.vn/
```

Trạng thái connector được kiểm tra trên Dashboard. Mỗi URL HTTPS được mở riêng để xác nhận Nginx trả đúng trang. [Tài liệu Cloudflare Tunnel](https://developers.cloudflare.com/tunnel/get-started/)

![PowerShell đối chiếu Ubuntu WSL 2, bản Docker Desktop đã cài và hai route do Cloudflare gửi tới connector](images/12-doi-chieu-cai-dat-va-route.png)

Log của connector xác nhận Cloudflare đã gửi đủ hai route, cùng trỏ tới `http://nginx:80`.

![PowerShell xác nhận Compose hợp lệ, Nginx kiểm tra thành công và cloudflared đăng ký kết nối HTTP/2](images/09-kiem-tra-docker-nginx-tunnel.png)

![Website hồ sơ trên web1.damngocson.id.vn, có thanh địa chỉ, thanh tác vụ và giờ hệ thống](images/01-web1-ho-so-https.png)

### Tổng kết và bài học kinh nghiệm
Ở lần thử trên máy Cloud, connector chưa đăng ký được nên hai tên miền báo lỗi 1033. Trên Windows, máy Linux của Podman không khởi động được nên dự án chuyển sang Docker Desktop. Khi Tunnel vừa chạy, `web1` có lúc trả HTTP 530. Sau khi connector kết nối, cả hai website đều trả HTTP 200 qua HTTPS.

Khi tên miền chưa mở được, cần xem log `cloudflared` và kiểm tra trạng thái connector trước khi sửa route.

## Bài 2. Xây dựng API và tích hợp website

### 1. Tạo REST API trong Node-RED
API tính tổng chi phí từ bốn giao dịch mẫu. Luồng lưu trong `node-red/flows.json`, gồm HTTP In nhận `GET /api/thong-ke`, Function tính tổng và cộng theo nhóm, rồi HTTP Response trả JSON. Kết quả mẫu là **350.000 ₫**, gồm 200.000 ₫ học tập, 50.000 ₫ đi lại và 100.000 ₫ ăn uống.

![Flow Node-RED gồm HTTP In, Function tính tổng và HTTP Response trả JSON](images/05-node-red-flow.png)

### 2. Chuyển tiếp API qua Nginx
Nginx chuyển yêu cầu `/api/thong-ke` của trang thống kê tới `node-red:1880`. JavaScript gọi đường dẫn tương đối nên trình duyệt gửi yêu cầu tới cùng tên miền với trang đang mở.

![Tệp Nginx default.conf với hai virtual host và proxy_pass tới Node-RED](images/07-cau-hinh-nginx.png)

![Phản hồi JSON tại đường dẫn API công khai trả tổng 350000](images/04-api-json-https.png)

```nginx
location = /api/thong-ke {
    proxy_pass http://node-red:1880;
}
```

### 3. Tích hợp vào giao diện
Khi người dùng bấm **Tải dữ liệu**, JavaScript gọi `fetch`, kiểm tra mã HTTP và đọc JSON để hiển thị tổng, chi phí theo nhóm và bảng giao dịch. Nếu yêu cầu thất bại, giao diện hiện thông báo và cho phép bấm thử lại.

```html
<button id="load" type="button">Tải dữ liệu</button>
```

```javascript
const response = await fetch("/api/thong-ke");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();
```

```powershell
curl.exe -fsS http://localhost:8081/api/thong-ke
curl.exe -fsS https://web2.damngocson.id.vn/api/thong-ke
```

Khi bấm **Tải dữ liệu**, tab **Network** trong DevTools ghi nhận yêu cầu `thong-ke` trả HTTP 200. Trang hiển thị đủ bốn giao dịch với tổng **350.000 ₫**.

![Chrome DevTools Network hiển thị yêu cầu fetch thong-ke trả HTTP 200 và website hiển thị tổng 350.000 đồng](images/11-devtools-network-api.png)

![Website thống kê trên web2.damngocson.id.vn hiển thị bốn giao dịch và tổng 350.000 đồng](images/02-web2-thong-ke-https.png)

### Tổng kết và bài học kinh nghiệm
Lần dựng đầu gặp lỗi vì Docker Hub không có tag `nodered/node-red:4`. Đổi Dockerfile sang tag `4.1.0` thì dựng thành công. API qua Nginx trả cùng một tổng trên localhost và qua HTTPS.

Khi dựng image lỗi, cần kiểm tra tag trước. Đường dẫn API tương đối giúp dùng cùng một đoạn JavaScript trên localhost và tên miền thật.
