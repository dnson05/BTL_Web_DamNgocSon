# BÀI TẬP LỚN

**TRƯỜNG ĐẠI HỌC KỸ THUẬT CÔNG NGHIỆP**  
**KHOA ĐIỆN TỬ**

**Học phần** Lập trình Web  
**Đề tài** Xây dựng hạ tầng máy chủ, triển khai đa tên miền và tích hợp dịch vụ API

| Thông tin | Nội dung |
| --- | --- |
| Giảng viên hướng dẫn | Đỗ Duy Cốp |
| Sinh viên | Đàm Ngọc Sơn |
| Mã sinh viên | K235480106061 |
| Lớp | K59KMT |

**THÁI NGUYÊN · 2026**

## Mục lục

- [Chương 1. Tổng quan và mô hình hệ thống](#chương-1-tổng-quan-và-mô-hình-hệ-thống)
  - [1.1. Thông tin tổng quan](#11-thông-tin-tổng-quan)
  - [1.2. Mục tiêu](#12-mục-tiêu)
  - [1.3. Mô hình hệ thống](#13-mô-hình-hệ-thống)
  - [1.4. Bảng tên miền và dịch vụ](#14-bảng-tên-miền-và-dịch-vụ)
  - [1.5. Quy hoạch cổng](#15-quy-hoạch-cổng)
- [Chương 2. Xây dựng hạ tầng máy chủ và triển khai đa tên miền](#chương-2-xây-dựng-hạ-tầng-máy-chủ-và-triển-khai-đa-tên-miền)
  - [2.1. Thiết lập Ubuntu trên WSL 2](#21-thiết-lập-ubuntu-trên-wsl-2)
  - [2.2. Cài đặt Docker Desktop và Docker Compose](#22-cài-đặt-docker-desktop-và-docker-compose)
  - [2.3. Cấu trúc thư mục dự án](#23-cấu-trúc-thư-mục-dự-án)
  - [2.4. Cấu hình tên miền và Cloudflare Tunnel](#24-cấu-hình-tên-miền-và-cloudflare-tunnel)
  - [2.5. Tạo cấu hình và mã nguồn website](#25-tạo-cấu-hình-và-mã-nguồn-website)
  - [2.6. Khởi chạy hệ thống và kiểm tra](#26-khởi-chạy-hệ-thống-và-kiểm-tra)
  - [2.7. Tổng kết và bài học kinh nghiệm](#27-tổng-kết-và-bài-học-kinh-nghiệm)
- [Chương 3. Xây dựng và tích hợp dịch vụ API](#chương-3-xây-dựng-và-tích-hợp-dịch-vụ-api)
  - [3.1. Xây dựng API bằng Node-RED](#31-xây-dựng-api-bằng-node-red)
  - [3.2. Định tuyến API qua Nginx](#32-định-tuyến-api-qua-nginx)
  - [3.3. Tích hợp JavaScript Fetch vào giao diện](#33-tích-hợp-javascript-fetch-vào-giao-diện)
  - [3.4. Kiểm thử toàn hệ thống](#34-kiểm-thử-toàn-hệ-thống)
  - [3.5. Tổng kết và bài học kinh nghiệm](#35-tổng-kết-và-bài-học-kinh-nghiệm)

## Chương 1. Tổng quan và mô hình hệ thống

### 1.1. Thông tin tổng quan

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

Thư mục dự án là `BTL_Web_DamNgocSon`. Máy Windows sử dụng Ubuntu 24.04 trên WSL 2 để kiểm tra môi trường Linux và Docker Desktop với backend WSL 2 để chạy các container.

### 1.2. Mục tiêu

- **Bài 1.** Khởi tạo Ubuntu trên WSL 2, chạy năm dịch vụ bằng Docker Compose và công khai hai website qua Cloudflare Tunnel.
- **Bài 2.** Tạo API thống kê chi phí bằng Node-RED, định tuyến qua Nginx và hiển thị dữ liệu trên website bằng JavaScript.

**Phạm vi và tiêu chí đánh giá**

Phần hạ tầng được đánh giá theo khả năng chạy đồng thời các dịch vụ và phục vụ đúng nội dung theo từng tên miền. Trang hồ sơ phải đọc được từ `web1`. Trang thống kê phải đọc được từ `web2` và có giao diện gọi API. Hai địa chỉ công khai dùng HTTPS trong khi MariaDB và trình soạn thảo Node-RED được sử dụng trên máy triển khai. Vì mỗi thành phần có một vai trò riêng, kết quả kiểm tra được ghi theo từng lớp gồm tiến trình Docker, định tuyến Nginx, kết nối Tunnel và giao diện trên trình duyệt.

Phần API được đánh giá theo cả nội dung và khả năng tích hợp. Phản hồi cần có đủ bốn giao dịch mẫu, tổng của từng nhóm và tổng chung. Việc nhận được HTTP 200 chỉ xác nhận yêu cầu được xử lý thành công về mặt giao thức. Để kiểm tra giá trị, số giao dịch trong JSON và tổng tiền phải khớp với dữ liệu mẫu. Để kiểm tra giao diện, cần bấm nút **Tải dữ liệu** rồi đối chiếu các số liệu hiển thị với chính phản hồi đó.

Tên miền, thư mục dự án và thông tin sinh viên xuất hiện tại các vị trí khác nhau nhằm phục vụ việc đối chiếu bài làm. Bảng thông tin ở đầu báo cáo cho biết địa chỉ công khai và kho mã nguồn. Hai trang web hiển thị thông tin sinh viên trong giao diện. Các ảnh bước cấu hình và phép thử chỉ ra tệp hoặc dịch vụ liên quan. Khi đọc một ảnh kết quả, có thể quay lại đúng mục giải thích lệnh, cổng hoặc đoạn mã đã tạo ra kết quả đó.

Dữ liệu thống kê trong phạm vi bài là bộ mẫu cố định. Mục tiêu của dữ liệu này là kiểm tra toàn bộ đường đi của yêu cầu qua các thành phần, từ trình duyệt tới Node-RED. MariaDB được chạy và kiểm tra riêng như một phần của hạ tầng quản trị cơ sở dữ liệu. Các phép thử được ghi ở Chương 3 tập trung vào kết quả đọc dữ liệu và cách JavaScript đưa kết quả lên giao diện.

### 1.3. Mô hình hệ thống

Trình duyệt gửi yêu cầu HTTPS đến Cloudflare. Connector `cloudflared` chuyển yêu cầu tới Nginx trên mạng Compose. Nginx chọn website dựa trên tên miền. Riêng đường dẫn `/api/thong-ke` của trang thống kê được chuyển tiếp tới Node-RED.

```text
Trình duyệt ── HTTPS ──> Cloudflare ── Tunnel ──> cloudflared
                                                    │
                                               Nginx :80
                                       ┌────────────┴────────────┐
                                    Hồ sơ                    Thống kê
                                                             │
                                                     /api/thong-ke
                                                             │
                                                        Node-RED :1880

phpMyAdmin ── mạng Docker ──> MariaDB :3306 ──> volume db
```

**Đường đi của một yêu cầu API**

1. Trang thống kê gọi `GET /api/thong-ke` từ trình duyệt.
2. Cloudflare tiếp nhận kết nối HTTPS và chuyển yêu cầu tới connector của Tunnel.
3. Connector gọi `http://nginx:80`. Nginx chọn cấu hình của `web2.damngocson.id.vn` dựa vào tên máy chủ của yêu cầu.
4. Nginx nhận ra đường dẫn API và chuyển tiếp tới `http://node-red:1880/api/thong-ke`. Node-RED tính dữ liệu và trả JSON theo đường ngược lại.
5. JavaScript nhận JSON rồi cập nhật tổng chi phí, danh sách nhóm và bảng giao dịch.

MariaDB và phpMyAdmin dùng để minh chứng nhóm dịch vụ quản trị dữ liệu. Bốn giao dịch mẫu của API nằm trong node Function, vì vậy việc tính tổng không phụ thuộc vào bảng của MariaDB.

### 1.4. Bảng tên miền và dịch vụ

| Địa chỉ | Mục đích | Dịch vụ xử lý |
| --- | --- | --- |
| `web1.damngocson.id.vn` | Website hồ sơ sinh viên | Nginx, `/srv/web/profile` |
| `web2.damngocson.id.vn` | Website thống kê chi phí | Nginx, `/srv/web/dashboard` |
| `web2.damngocson.id.vn/api/thong-ke` | API trả JSON | Nginx chuyển tiếp tới Node-RED |

**Vì sao hai tên miền có thể dùng cùng một cổng**

Một máy chủ HTTP có thể phục vụ nhiều website trên cùng cổng khi tên máy chủ của yêu cầu khác nhau. Trong bài này, Cloudflare Tunnel gửi cả hai tên miền đến cùng đích `nginx:80`. Nginx nhận thông tin tên miền từ yêu cầu và dùng `server_name` để chọn cấu hình tương ứng. Mỗi cấu hình có một thư mục `root` riêng. Thay đổi nội dung hồ sơ vì vậy chỉ liên quan tới thư mục của website hồ sơ. Phần giao diện thống kê và JavaScript của nó nằm trong thư mục dashboard.

Dưới góc nhìn người truy cập, `web1` và `web2` là hai địa chỉ độc lập. Dưới góc nhìn máy triển khai, chúng chia sẻ Nginx, mạng Compose và một connector. Cách tổ chức này giảm số dịch vụ phải chạy. Đồng thời, khi kiểm tra lỗi cần xác định đúng phạm vi. Nếu cả hai tên miền cùng không phản hồi, kiểm tra connector và Nginx trước. Nếu chỉ sai nội dung ở một tên miền, kiểm tra `server_name` và thư mục phục vụ của tên miền đó.

Đường dẫn `/api/thong-ke` được xử lý riêng trong cấu hình `web2`. Với những đường dẫn thông thường, Nginx đọc tệp tĩnh của trang thống kê. Với đường dẫn API, Nginx chuyển yêu cầu tới Node-RED. Vì vậy trang HTML và dữ liệu có thể cùng xuất hiện dưới một tên miền mặc dù thực tế được tạo bởi hai thành phần khác nhau.

### 1.5. Quy hoạch cổng

| Dịch vụ | Cổng trong container | Cổng trên Windows | Phạm vi |
| --- | --- | --- | --- |
| Nginx | 80, 8080, 8081 | 8080, 8081 | Cổng 80 nhận yêu cầu từ Tunnel. Hai cổng còn lại chỉ mở trên localhost. |
| Node-RED | 1880 | 1880 | Trình soạn thảo chỉ mở trên localhost. |
| MariaDB | 3306 | Không công bố | Kết nối trên mạng Docker Compose. |
| phpMyAdmin | 80 | 8082 | Chỉ mở trên localhost. |
| cloudflared | Kết nối đi | Không công bố | Kết nối ra Cloudflare. |

**Phân biệt cổng container và cổng trên Windows**

Cổng trong container là nơi chương trình lắng nghe trên mạng Docker. Cổng trên Windows là điểm truy cập dùng khi chạy thử từ trình duyệt hoặc PowerShell của máy triển khai. Ví dụ, phpMyAdmin lắng nghe cổng 80 bên trong container, nhưng được mở từ Windows ở `localhost:8082`. Tương tự, ứng dụng Node-RED được truy cập từ Windows ở cổng 1880, còn bên trong Compose được định danh là `node-red:1880`.

Các cổng quản lý và thử nghiệm trên Windows dùng địa chỉ `127.0.0.1` khi công bố bằng Compose. Điều này giữ các điểm thử và quản trị trong phạm vi máy triển khai. Yêu cầu công khai được định tuyến qua các hostname của Cloudflare Tunnel. MariaDB chỉ mở cổng bên trong mạng Compose. phpMyAdmin gọi trực tiếp đến tên dịch vụ `mariadb` trên mạng đó và không cần công bố cổng cơ sở dữ liệu cho Windows.

Sự phân biệt này giúp tránh nhầm địa chỉ khi cấu hình. Trong tệp Nginx, `node-red:1880` là đích kết nối từ một container sang một container khác. Trong PowerShell, `localhost:1880` là cổng được Windows chuyển tiếp đến Node-RED. Cả hai có thể đưa yêu cầu tới cùng luồng API, nhưng được dùng từ hai môi trường khác nhau.

## Chương 2. Xây dựng hạ tầng máy chủ và triển khai đa tên miền

### 2.1. Thiết lập Ubuntu trên WSL 2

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

**Kiểm tra ở từng môi trường làm việc**

PowerShell được dùng để chạy lệnh `wsl` và xem danh sách các bản phân phối đã đăng ký. Cột VERSION phản ánh bản phân phối đang dùng WSL 1 hay WSL 2. Cột STATE thay đổi theo việc bản phân phối đang hoạt động tại thời điểm kiểm tra. Do đó, Ubuntu có thể hiện `Stopped` trong danh sách và vẫn mở bình thường bằng lệnh `wsl -d Ubuntu-24.04`.

Trong Ubuntu, `/etc/os-release` mô tả bản phân phối Linux còn `uname -r` hiển thị phiên bản nhân đang chạy. Đây là hai thông tin khác nhau. Ảnh lần mở Ubuntu đầu tiên còn ghi lại việc tạo tài khoản mặc định rồi đi vào dấu nhắc Linux. Sau đó, lệnh `pwd` xác nhận đã chuyển đến thư mục dự án trong đường dẫn `/mnt/d`. Lệnh `ls` cho thấy Ubuntu đọc được tệp `docker-compose.yml` trên ổ D của Windows.

Thao tác kiểm tra thư mục có ý nghĩa vì cấu hình Compose gắn các đường dẫn tương đối như `./web` và `./nginx/default.conf`. Khi sử dụng lệnh ở thư mục dự án, có thể đối chiếu ngay các tệp đang được gắn vào container. Các lệnh Docker trong báo cáo được chạy ở PowerShell với Docker Desktop. Kiểm tra từ Ubuntu dùng để xác nhận môi trường Linux và đường dẫn dự án, đồng thời giúp phân biệt cú pháp lệnh của PowerShell với cú pháp của Bash.

### 2.2. Cài đặt Docker Desktop và Docker Compose

**Bước 1. Cài Docker Desktop trên Windows**

Gói Docker Desktop được cài qua WinGet. Trình cài đặt sử dụng backend WSL 2, như ghi trong nhật ký gốc ở bên dưới.

```powershell
winget install --id Docker.DockerDesktop --exact --source winget --interactive
```

**Bước 2. Mở Docker Desktop và xác nhận Linux Engine**

Sau khi khởi động Docker Desktop, `docker version` cần hiện được thông tin cả phần Client và Server. Client chạy trên Windows, còn Server của bài dùng `linux/amd64`. Lệnh `docker compose version` xác nhận Compose có sẵn.

**Bước 3. Chạy container kiểm thử**

Lệnh `docker run --rm hello-world` kiểm tra Docker Engine có thể tải image, tạo container và chạy chương trình. Tham số `--rm` xóa container thử nghiệm sau khi chương trình kết thúc.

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

**Diễn giải kết quả kiểm tra Docker**

`docker version` hiển thị hai nhóm thông tin. Mục Client xác nhận chương trình dòng lệnh đã được cài. Mục Server cho biết Client đã kết nối tới Docker Engine. Nếu chỉ nhận thông tin Client và thông báo không kết nối được Server, cần xem Docker Desktop có đang chạy trước khi thử các lệnh Compose. Trong ảnh minh chứng, mục Server báo nền tảng `linux/amd64` và phần Client dùng ngữ cảnh `desktop-linux`, phù hợp với các image Linux của dự án.

Compose chịu trách nhiệm đọc tệp khai báo và quản lý các dịch vụ như một nhóm. Lệnh kiểm tra phiên bản Compose xác nhận có thể sử dụng cú pháp `docker compose` trong PowerShell. Phép thử `hello-world` kiểm tra thêm khả năng tải và chạy một image. Khi thấy dòng `Hello from Docker!`, bước xác minh Engine đã hoàn thành và có thể chuyển sang dựng hạ tầng của bài tập.

Nhật ký cài đặt Docker Desktop là nguồn để đối chiếu phiên bản trình cài đặt và backend được chọn. Ảnh có dòng `Installation succeeded` ghi kết quả của lần cài ban đầu. Ảnh PowerShell chạy `docker version` và `hello-world` ghi kết quả sau khi cài. Nhờ hai loại minh chứng, có thể xem cả lựa chọn lúc cài đặt lẫn trạng thái hoạt động của Engine.

### 2.3. Cấu trúc thư mục dự án

Mã nguồn được đặt trong `D:/BTL_Web_DamNgocSon`. Từ Ubuntu, thư mục này có đường dẫn `/mnt/d/BTL_Web_DamNgocSon`.

```text
BTL_Web_DamNgocSon/
├── README.md
├── docker-compose.yml
├── .env.example
├── images/
├── nginx/
│   └── default.conf
├── node-red/
│   ├── Dockerfile
│   └── flows.json
└── web/
    ├── profile/
    └── dashboard/
```

Tệp `.env.example` ghi tên các biến cần cấu hình. Tệp `.env` chứa mật khẩu MariaDB và token Tunnel, được lưu trên máy triển khai.

**Vai trò của các thư mục**

| Tệp hoặc thư mục | Vai trò |
| --- | --- |
| `docker-compose.yml` | Khai báo image, cổng, biến môi trường, thư mục gắn vào container và thứ tự khởi động. |
| `nginx/default.conf` | Khai báo hai website, một máy chủ mặc định và đường dẫn reverse proxy cho API. |
| `node-red/Dockerfile` và `flows.json` | Đóng gói luồng API vào image Node-RED của dự án. |
| `web/profile/` và `web/dashboard/` | Hai bộ tệp HTML, CSS và JavaScript được Nginx phục vụ. |
| `images/` | Ảnh gốc được liên kết từ báo cáo bằng đường dẫn tương đối. |

Có thể rà lại cây thư mục bằng lệnh sau trong PowerShell trước khi chạy Compose.

```powershell
Set-Location D:/BTL_Web_DamNgocSon
Get-ChildItem -Name
Get-ChildItem nginx, node-red, web -Recurse -File |
    Select-Object FullName
```

### 2.4. Cấu hình tên miền và Cloudflare Tunnel

Hai tên miền phụ dùng chung một Cloudflare Tunnel. Cả `web1.damngocson.id.vn` và `web2.damngocson.id.vn` đều trỏ đến `http://nginx:80`. Nginx dựa vào tên miền trong yêu cầu để chọn thư mục của từng website. Token Tunnel được lưu trong biến `TUNNEL_TOKEN` của tệp `.env`.

![PowerShell đối chiếu Ubuntu WSL 2, bản Docker Desktop đã cài và hai route do Cloudflare gửi tới connector](images/12-doi-chieu-cai-dat-va-route.png)

Log của connector xác nhận Cloudflare đã gửi đủ hai route, cùng trỏ tới `http://nginx:80`.

**Các bước thiết lập route**

1. Mở khu vực quản lý Tunnel trên Cloudflare Dashboard và chọn Tunnel dùng cho bài tập.
2. Trong phần Published application routes, tạo route cho từng tên miền phụ bằng các giá trị trong bảng.
3. Sao chép token dành cho connector vào biến `TUNNEL_TOKEN` của `.env` trên máy chạy Docker.
4. Khởi động connector bằng profile `public` ở bước 2.6. Kiểm tra trạng thái Tunnel và tên miền thật sau khi connector kết nối.

| Tên miền phụ | Loại dịch vụ | Địa chỉ đích |
| --- | --- | --- |
| `web1.damngocson.id.vn` | HTTP | `http://nginx:80` |
| `web2.damngocson.id.vn` | HTTP | `http://nginx:80` |

`nginx` là tên dịch vụ mà container cloudflared có thể phân giải trên mạng Compose. Cổng `80` là cổng Nginx lắng nghe trong container. Các cổng `8080` và `8081` dành cho kiểm tra từ Windows.

**Tên miền công khai và trạng thái connector**

Route trên Dashboard mô tả tên miền và dịch vụ mà Cloudflare cần chuyển yêu cầu tới. Trạng thái connector cho biết máy chạy Docker đã lập được kết nối với Cloudflare hay chưa. Khi route đã lưu, vẫn cần kiểm tra connector đang hoạt động. Trong ảnh Dashboard, Tunnel báo Healthy, có một replica và hai route. Trong log cục bộ, dòng cấu hình nhận từ Cloudflare cho thấy cả hai hostname được gửi đến connector với đích `http://nginx:80`.

Việc kiểm tra theo hai nguồn giúp phát hiện lỗi theo đúng lớp. Khi Dashboard đã có hai hostname nhưng connector chưa đăng ký, cần xem trạng thái dịch vụ cloudflared và nhật ký kết nối. Khi connector đã hoạt động nhưng một website trả sai nội dung, cần kiểm tra tên miền của yêu cầu, khối `server_name` và các thư mục Nginx đang phục vụ. Khi website mở được nhưng nút tải dữ liệu thất bại, phép thử cần chuyển sang đường dẫn API và tab Network.

Đối với người dùng, địa chỉ sử dụng là hai URL HTTPS. Phần `http://nginx:80` trong route là địa chỉ nội bộ mà connector dùng để chuyển tiếp yêu cầu. Vì vậy, website vẫn hiển thị URL HTTPS trên trình duyệt. Token kết nối chỉ cần thiết cho container cloudflared trên máy triển khai và được đọc từ tệp môi trường.

### 2.5. Tạo cấu hình và mã nguồn website

Nginx phục vụ hai website và chuyển yêu cầu API sang Node-RED. MariaDB lưu dữ liệu trong volume `db`, còn phpMyAdmin kết nối tới `mariadb` qua mạng Compose. Dịch vụ cloudflared nằm trong profile `public`, nên có thể chạy thử các dịch vụ nội bộ trước khi bật Tunnel.

![Tệp docker-compose.yml khai báo năm dịch vụ và các biến môi trường](images/06-cau-hinh-docker-compose.png)

**Nội dung tệp docker-compose.yml**

Các khối dưới đây nối tiếp nhau trong cùng một tệp.

```yaml
name: btl-web-damngocson
services:
  nginx:
    image: nginx:alpine
    ports:
      - "127.0.0.1:8080:8080"
      - "127.0.0.1:8081:8081"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
      - ./web:/srv/web:ro
    depends_on: [node-red]
  node-red:
    build: ./node-red
    ports:
      - "127.0.0.1:1880:1880"
```

```yaml
  mariadb:
    image: mariadb:11.4
    environment:
      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASSWORD:?Copy .env.example to .env}
      MARIADB_DATABASE: btl_web
      MARIADB_USER: btl
      MARIADB_PASSWORD: ${DB_PASSWORD:?Set DB_PASSWORD}
    volumes:
      - db:/var/lib/mysql
    healthcheck:
      test: ["CMD", "healthcheck.sh", "--connect", "--innodb_initialized"]
      interval: 5s
      timeout: 3s
      retries: 20
  phpmyadmin:
    image: phpmyadmin:5-apache
    environment:
      PMA_HOST: mariadb
    ports:
      - "127.0.0.1:8082:80"
    depends_on:
      mariadb:
        condition: service_healthy
```

```yaml
  cloudflared:
    image: cloudflare/cloudflared:latest
    profiles: [public]
    command: tunnel --no-autoupdate --protocol http2 run
    environment:
      TUNNEL_TOKEN: ${TUNNEL_TOKEN:-}
    depends_on: [nginx]
    restart: unless-stopped
```

```yaml
volumes:
  db:
```

Trang hồ sơ nằm trong `web/profile/index.html`. Trang thống kê nằm trong `web/dashboard/index.html` và dùng `web/dashboard/app.js` để tải dữ liệu. Hai website cùng hiển thị họ tên, mã sinh viên, lớp và học phần. Tệp `nginx/default.conf` dùng hai giá trị `server_name` để phân biệt website.

**Cách Nginx chọn website**

Khối đầu tiên trả 404 cho yêu cầu có tên miền không khớp. Hai khối còn lại dùng `server_name` để chọn thư mục tài liệu của từng website. Với yêu cầu thử từ Windows, cổng 8080 đi vào trang hồ sơ và cổng 8081 đi vào trang thống kê.

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 404;
}
server {
    listen 80;
    listen 8080;
    server_name web1.damngocson.id.vn;
    root /srv/web/profile;
    location / { try_files $uri $uri/ =404; }
}
server {
    listen 80;
    listen 8081;
    server_name web2.damngocson.id.vn;
    root /srv/web/dashboard;
    location / { try_files $uri $uri/ =404; }
    location = /api/thong-ke {
        proxy_pass http://node-red:1880;
    }
}
```

Thư mục `web/` và cấu hình Nginx được gắn ở chế độ chỉ đọc trong container. HTML và CSS của hai trang nằm trên máy Windows và được Nginx phục vụ từ thư mục đã gắn.

**Cách Compose tổ chức dịch vụ và dữ liệu**

Tệp Compose mô tả các dịch vụ theo tên cố định, nhờ vậy các container có thể gọi nhau mà không cần ghi địa chỉ IP cố định. Chẳng hạn, biến `PMA_HOST` trỏ phpMyAdmin đến `mariadb`, còn Nginx gọi API tại tên `node-red`. Một container được tạo lại có thể nhận IP khác trong mạng Docker, trong khi tên dịch vụ vẫn là điểm kết nối mà tệp cấu hình sử dụng.

MariaDB dùng volume `db` gắn vào thư mục dữ liệu của container. Cấu hình này cho phép dữ liệu tiếp tục tồn tại qua những lần khởi động và tạo lại container thông thường khi volume cũ vẫn được sử dụng. Các biến `MARIADB_DATABASE` và `MARIADB_USER` quy định tên cơ sở dữ liệu và tài khoản ứng dụng khi MariaDB khởi tạo volume lần đầu. Vì cơ sở dữ liệu đã tồn tại có trạng thái riêng, việc sửa biến môi trường về sau không tự động đổi thông tin của dữ liệu đã khởi tạo.

Phần `healthcheck` chạy trong container MariaDB để kiểm tra kết nối và tình trạng khởi tạo của InnoDB. phpMyAdmin phụ thuộc vào điều kiện `service_healthy`, vì thế Compose chờ MariaDB đạt trạng thái khỏe trước khi khởi động phpMyAdmin. Phép thử trên trình duyệt vẫn có vai trò riêng. HTTP 200 ở cổng 8082 cho thấy phpMyAdmin có phản hồi, còn danh sách cơ sở dữ liệu sau khi đăng nhập xác nhận tài khoản có thể kết nối MariaDB.

Hai website và cấu hình Nginx được gắn từ thư mục dự án ở chế độ chỉ đọc. Cách bố trí này giúp mã nguồn có thể xem trực tiếp trong GitHub và đối chiếu với tệp được dùng trong container. Trong khi đó, image Node-RED được build từ Dockerfile và đưa tệp `flows.json` vào khi dựng image. Nếu sửa luồng nguồn trong dự án, cần dựng lại image để phiên bản container mới dùng tệp vừa sửa.

### 2.6. Khởi chạy hệ thống và kiểm tra

**Khởi động các dịch vụ nội bộ**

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

**Kiểm tra trên localhost**

Trang hồ sơ chạy ở cổng 8080, trang thống kê ở cổng 8081 và trình soạn thảo Node-RED ở cổng 1880. Để kiểm tra kết nối tới MariaDB, mở phpMyAdmin ở cổng 8082 và đăng nhập bằng tài khoản `btl`. Mật khẩu lấy từ biến `DB_PASSWORD` trong `.env`.

![PowerShell hiển thị Hello from Docker, HTTP 200 ở ba cổng cục bộ, API trả tổng 350000 và MariaDB healthcheck OK](images/10-hello-world-va-localhost.png)

![Kiểm tra phpMyAdmin trả HTTP 200 và truy vấn xác thực MariaDB chọn btl_web bằng tài khoản btl](images/13-kiem-tra-mariadb.png)

Sau khi đăng nhập, cơ sở dữ liệu `btl_web` xuất hiện ở cột trái. Hai website và phpMyAdmin đều trả HTTP 200 khi kiểm tra trên localhost.

**Bật Tunnel và kiểm tra qua HTTPS**

```powershell
docker compose --profile public config --quiet
docker compose --profile public up -d
docker compose --profile public ps
docker compose logs --tail 30 cloudflared
curl.exe -fsS https://web1.damngocson.id.vn/
curl.exe -fsS https://web2.damngocson.id.vn/
```

![Docker Desktop hiển thị cả năm container của dự án đang chạy](images/03-docker-compose-nam-dich-vu.png)

![PowerShell xác nhận Compose hợp lệ, Nginx kiểm tra thành công và cloudflared đăng ký kết nối HTTP/2](images/09-kiem-tra-docker-nginx-tunnel.png)

![Website hồ sơ trên web1.damngocson.id.vn, có thanh địa chỉ, thanh tác vụ và giờ hệ thống](images/01-web1-ho-so-https.png)

Trang thống kê cũng được kiểm tra qua tên miền thật. Ảnh kết quả sau khi gọi API nằm ở mục 3.4.

**Ý nghĩa của các lệnh xác minh**

- `docker compose config --quiet` đọc cấu hình và trả kết quả kiểm tra cú pháp. Chế độ quiet tránh in nội dung cấu hình đã thay biến môi trường.
- `docker compose --profile public ps` cho biết dịch vụ nào đã được tạo và đang chạy.
- `docker compose exec nginx nginx -t` xác minh tệp cấu hình mà Nginx thực sự đọc bên trong container.
- Log `Registered tunnel connection` cho biết connector đã kết nối Cloudflare. Sau đó cần mở cả hai địa chỉ HTTPS để xác nhận Nginx chọn đúng website.

**Thứ tự kiểm tra khi khởi chạy**

Quy trình bắt đầu bằng `docker compose config --quiet` để phát hiện lỗi cú pháp hoặc biến môi trường còn thiếu. Sau đó mới chạy `docker compose up -d --build` và xem trạng thái container. Bước tiếp theo là kiểm tra cấu hình bên trong Nginx bằng `nginx -t`. Thứ tự này giúp phân biệt lỗi trong tệp khai báo với lỗi khi chương trình bên trong container đọc cấu hình.

Khi các dịch vụ cục bộ đã hoạt động, các trang được kiểm tra qua localhost trước rồi mới bật profile `public`. Hai cổng Nginx trên Windows cho phép xem nội dung của từng website mà chưa cần đi qua Tunnel. Trong bước xác minh MariaDB, việc đăng nhập phpMyAdmin và thấy cơ sở dữ liệu `btl_web` là phép kiểm tra bổ sung sau khi healthcheck báo khỏe.

Sau khi bật Tunnel, cần đối chiếu hai URL thật trên trình duyệt. Trang hồ sơ được kiểm tra dựa trên tiêu đề và thông tin sinh viên. Trang thống kê được kiểm tra dựa trên giao diện và khả năng tải dữ liệu. Nếu mới kiểm tra một trong hai tên miền thì chưa thể kết luận Nginx đã chọn đúng cả hai virtual host. Ảnh của từng trang ghi URL trên thanh địa chỉ để liên hệ giao diện với cấu hình tên miền tương ứng.

### 2.7. Tổng kết và bài học kinh nghiệm

Ở lần thử trên máy Cloud, connector chưa đăng ký được nên hai tên miền báo lỗi 1033. Trên Windows, máy Linux của Podman không khởi động được nên dự án chuyển sang Docker Desktop. Khi Tunnel vừa chạy, `web1` có lúc trả HTTP 530. Sau khi connector kết nối, cả hai website đều trả HTTP 200 qua HTTPS.

Khi tên miền chưa mở được, cần xem log `cloudflared` và kiểm tra trạng thái connector trước khi sửa route.

| Hiện tượng quan sát được | Phạm vi kiểm tra | Cách xử lý trong dự án |
| --- | --- | --- |
| Tên miền báo lỗi 1033 ở phiên Cloud | Trạng thái kết nối của connector | Chạy lại connector trên Windows, xem log và đợi Tunnel chuyển sang Healthy. |
| Máy Linux Podman không khởi động | Nền tảng chạy container | Dùng Docker Desktop với backend WSL 2. |
| `web1` có lúc trả HTTP 530 khi Tunnel vừa khởi động | Thời điểm connector đăng ký | Đợi dòng log đăng ký kết nối rồi kiểm tra lại hai URL HTTPS. |

## Chương 3. Xây dựng và tích hợp dịch vụ API

### 3.1. Xây dựng API bằng Node-RED

API tính tổng chi phí từ bốn giao dịch mẫu. Luồng lưu trong `node-red/flows.json`, gồm HTTP In nhận `GET /api/thong-ke`, Function tính tổng và cộng theo nhóm, rồi HTTP Response trả JSON. Kết quả mẫu là **350.000 ₫**, gồm 200.000 ₫ học tập, 50.000 ₫ đi lại và 100.000 ₫ ăn uống.

![Flow Node-RED gồm HTTP In, Function tính tổng và HTTP Response trả JSON](images/05-node-red-flow.png)

HTTP In nhận yêu cầu GET. Function duyệt danh sách giao dịch, cộng vào biến tổng và gom số tiền vào từng nhóm. HTTP Response gửi dữ liệu với kiểu `application/json`. Có thể kiểm tra trực tiếp từ Windows bằng lệnh sau.

```powershell
curl.exe -fsS http://localhost:1880/api/thong-ke
```

**Cấu hình từng node của flow**

| Node | Cấu hình | Vai trò |
| --- | --- | --- |
| HTTP In | Method `GET`, URL `/api/thong-ke` | Nhận yêu cầu từ Nginx hoặc từ phép thử trực tiếp. |
| Function | `Tính tổng và nhóm chi phí` | Duyệt dữ liệu mẫu, tính tổng chung và tổng theo nhóm. |
| HTTP Response | Nhận thông điệp từ Function | Trả `msg.payload` dưới dạng JSON. |

**Mã xử lý của node Function**

```javascript
const giaoDich = [
    { noiDung: "Tài liệu học tập", nhom: "Học tập", soTien: 120000 },
    { noiDung: "Vé xe buýt", nhom: "Đi lại", soTien: 50000 },
    { noiDung: "In báo cáo", nhom: "Học tập", soTien: 80000 },
    { noiDung: "Ăn trưa", nhom: "Ăn uống", soTien: 100000 }
];
const theoNhom = {};
let tong = 0;
for (const { nhom, soTien } of giaoDich) {
    tong += soTien;
    theoNhom[nhom] = (theoNhom[nhom] ?? 0) + soTien;
}
msg.headers = { "Content-Type": "application/json; charset=utf-8" };
msg.payload = { ok: true, msg: "Thống kê chi phí", tong, theoNhom, giaoDich };
return msg;
```

Mỗi giao dịch được duyệt một lần. Biến `tong` ghi tổng chung, còn `theoNhom` ghi số tiền cộng dồn theo từng nhóm. Kết quả tính trực tiếp là `120000 + 50000 + 80000 + 100000 = 350000`.

| Nhóm | Giao dịch mẫu | Tổng |
| --- | --- | --- |
| Học tập | Tài liệu học tập và in báo cáo | 200.000 ₫ |
| Đi lại | Vé xe buýt | 50.000 ₫ |
| Ăn uống | Ăn trưa | 100.000 ₫ |

**Cấu trúc phản hồi và cách đối chiếu số liệu**

| Trường JSON | Kiểu dữ liệu | Cách sử dụng |
| --- | --- | --- |
| `ok` | Boolean | JavaScript kiểm tra phép xử lý trong API có thành công không. |
| `msg` | Chuỗi | Mô tả ngắn về kết quả trả về. |
| `tong` | Số | Tổng giá trị của tất cả giao dịch tính bằng đồng. |
| `theoNhom` | Đối tượng | Lưu tổng chi phí theo tên nhóm. |
| `giaoDich` | Mảng đối tượng | Chứa nội dung, nhóm và số tiền của từng dòng trong bảng. |

Trong Function, mỗi lượt lặp lấy số tiền từ một giao dịch và cộng vào biến `tong`. Cùng lúc đó, số tiền được cộng vào phần tử ứng với tên nhóm trong `theoNhom`. Nếu nhóm chưa xuất hiện, tổng ban đầu của nhóm là 0. Sau khi duyệt xong, một giao dịch đã đóng góp đúng một lần vào tổng chung và đúng một lần vào tổng của nhóm tương ứng. Đây là cơ sở để đối chiếu tổng các nhóm với tổng toàn bộ dữ liệu.

Có thể kiểm tra bằng tay theo hai cách. Cộng trực tiếp bốn số tiền cho kết quả 350.000 ₫. Cộng theo nhóm cho kết quả 200.000 ₫ học tập, 50.000 ₫ đi lại và 100.000 ₫ ăn uống. Cộng ba số theo nhóm cũng ra 350.000 ₫. Khi chạy thử, có thể so sánh lần lượt số lượng phần tử, giá trị của từng nhóm và tổng chung, thay vì chỉ đối chiếu con số cuối cùng.

API trả số tiền ở dạng số nguyên. Định dạng có dấu phân tách hàng nghìn và ký hiệu tiền tệ được áp dụng tại giao diện. Cách này cho phép dùng kết quả JSON để kiểm tra và tính toán trực tiếp. Giao diện có thể hiển thị theo ngôn ngữ Việt Nam mà không phải chuyển ngược chuỗi đã định dạng về số.

### 3.2. Định tuyến API qua Nginx

Nginx chuyển yêu cầu `/api/thong-ke` của trang thống kê tới `node-red:1880`. JavaScript gọi đường dẫn tương đối nên trình duyệt gửi yêu cầu tới cùng tên miền với trang đang mở.

![Tệp Nginx default.conf với hai virtual host và proxy_pass tới Node-RED](images/07-cau-hinh-nginx.png)

```nginx
location = /api/thong-ke {
    proxy_pass http://node-red:1880;
}
```

Chỉ thị `location = /api/thong-ke` khớp đúng đường dẫn API. `proxy_pass` chỉ định máy chủ Node-RED và giữ nguyên URI của yêu cầu. Vì route này nằm trong cấu hình `web2`, đường dẫn tương tự trên `web1` trả HTTP 404 khi không tìm được tệp tương ứng.

Có thể phân biệt lỗi backend và lỗi proxy bằng cách gọi cùng một API qua cổng 1880 rồi qua cổng 8081. Khi cả hai trả JSON đúng, phép thử tiếp theo là gọi qua HTTPS để kiểm tra cả tuyến Cloudflare.

**Địa chỉ tương đối và nguồn của yêu cầu**

Khi trình duyệt đang mở website ở `https://web2.damngocson.id.vn/`, lời gọi `fetch("/api/thong-ke")` được phân giải thành URL HTTPS trên cùng hostname. Khi mở website ở `http://localhost:8081/`, chính đoạn mã đó tạo yêu cầu HTTP trên cổng 8081. JavaScript vì vậy không cần thay URL theo từng môi trường kiểm thử.

Cùng nguồn nghĩa là giao thức, hostname và cổng của yêu cầu API khớp với trang đang mở. Nginx tiếp nhận yêu cầu ở nguồn đó rồi chuyển tiếp trong mạng Docker. Trình duyệt chỉ thấy địa chỉ Nginx công bố. Nó không cần phân giải tên dịch vụ `node-red` và không cần kết nối trực tiếp cổng 1880. Với trang HTTPS, đường dẫn tương đối cũng giữ giao thức HTTPS cho yêu cầu bên ngoài.

Khi kiểm tra Nginx, hai bằng chứng cần được đọc cùng nhau. Tệp cấu hình cho thấy `location` chỉ định chính xác đường dẫn cần chuyển tiếp. DevTools cho thấy trình duyệt gọi đúng URL trên `web2` và nhận mã HTTP 200. Từ đó có thể theo dõi cả cấu hình máy chủ lẫn yêu cầu do giao diện thực tế tạo ra.

### 3.3. Tích hợp JavaScript Fetch vào giao diện

Khi người dùng bấm **Tải dữ liệu**, JavaScript gọi `fetch`, kiểm tra mã HTTP và đọc JSON để hiển thị tổng, chi phí theo nhóm và bảng giao dịch. Nếu yêu cầu thất bại, giao diện hiện thông báo và cho phép bấm thử lại.

```html
<button id="load" type="button">Tải dữ liệu</button>
```

```javascript
const response = await fetch("/api/thong-ke");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();
```

**Mã xử lý sự kiện trong web/dashboard/app.js**

Khối đầu lấy các phần tử giao diện và chuẩn bị bộ định dạng tiền Việt Nam. Trong quá trình chờ dữ liệu, nút tạm bị vô hiệu hóa. Khối `finally` bật lại nút để có thể thử lại cả khi yêu cầu thành công hoặc gặp lỗi.

```javascript
const load = document.querySelector("#load");
const status = document.querySelector("#status");
const result = document.querySelector("#result");
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });

load.addEventListener("click", async () => {
    load.disabled = true;
    result.hidden = true;
    status.textContent = "Đang tải dữ liệu…";
    try {
        const response = await fetch("/api/thong-ke");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!data.ok) throw new Error("API báo lỗi");
        document.querySelector("#total").textContent = money.format(data.tong);
        const groups = Object.entries(data.theoNhom).map(([name, amount]) => {
            const item = document.createElement("li");
            item.textContent = `${name}: ${money.format(amount)}`;
            return item;
        });
        document.querySelector("#groups").replaceChildren(...groups);
        const rows = data.giaoDich.map(({ noiDung, nhom, soTien }) => {
            const row = document.createElement("tr");
            for (const value of [noiDung, nhom, money.format(soTien)]) {
                row.insertCell().textContent = value;
            }
            return row;
        });
        document.querySelector("#rows").replaceChildren(...rows);
        result.hidden = false;
        status.textContent = `Đã tải ${rows.length} giao dịch.`;
    } catch (error) {
        status.textContent = `Không tải được dữ liệu (${error.message}). Hãy thử lại.`;
    } finally {
        load.disabled = false;
    }
});
```

**Các trạng thái của giao diện**

Trước khi bấm nút, khu vực kết quả ở trạng thái ẩn. Khi yêu cầu bắt đầu, chương trình vô hiệu hóa nút để tránh bấm liên tiếp trong lúc đang tải, ẩn kết quả cũ và hiện thông báo đang tải. Lời gọi bất đồng bộ chờ phản hồi mà trình duyệt vẫn có thể hiển thị trạng thái hiện tại.

Sau khi nhận dữ liệu, JavaScript kiểm tra `response.ok` để phát hiện mã HTTP lỗi. Sau khi đọc được JSON, chương trình tiếp tục kiểm tra `data.ok` để xác nhận API báo thành công. Việc kiểm tra ở cả hai mức giúp tách lỗi giao thức HTTP khỏi trạng thái xử lý do nội dung phản hồi cung cấp. Khối `catch` hiện thông báo nếu yêu cầu lỗi hoặc nội dung không đọc được. Khối `finally` bật lại nút để có thể thử lần nữa.

Khi phản hồi hợp lệ, `Intl.NumberFormat` định dạng số tiền theo locale `vi-VN`. Danh sách nhóm được tạo từ các cặp tên nhóm và số tiền bằng `Object.entries`. Bảng được tạo từ mảng giao dịch. Mỗi dòng có ba ô gồm nội dung, nhóm và số tiền. `replaceChildren` thay thế các phần tử cũ để lần bấm tiếp theo hiển thị bộ dữ liệu mới, không thêm trùng vào bảng đang có.

Các giá trị văn bản được gán qua `textContent`. Giao diện đưa dữ liệu vào từng phần tử đã tạo sẵn, trong đó cấu trúc HTML của hàng và ô do JavaScript xác định. Khi toàn bộ hàng được tạo xong, khu vực kết quả mới hiện lên cùng thông báo số giao dịch đã tải.

### 3.4. Kiểm thử toàn hệ thống

```powershell
curl.exe -fsS http://localhost:8081/api/thong-ke
curl.exe -fsS https://web2.damngocson.id.vn/api/thong-ke
```

Khi bấm **Tải dữ liệu**, tab **Network** trong DevTools ghi nhận yêu cầu `thong-ke` trả HTTP 200. Trang hiển thị đủ bốn giao dịch với tổng **350.000 ₫**.

![Chrome DevTools Network hiển thị yêu cầu fetch thong-ke trả HTTP 200 và website hiển thị tổng 350.000 đồng](images/11-devtools-network-api.png)

![Website thống kê trên web2.damngocson.id.vn hiển thị bốn giao dịch và tổng 350.000 đồng](images/02-web2-thong-ke-https.png)

![Phản hồi JSON tại đường dẫn API công khai trả tổng 350000](images/04-api-json-https.png)

**Bảng kết quả đối chiếu**

| Đường kiểm thử | Kết quả mong đợi | Kết quả kiểm tra |
| --- | --- | --- |
| `localhost:1880/api/thong-ke` | Node-RED trả JSON trực tiếp | HTTP 200, 4 giao dịch, tổng 350.000 ₫ |
| `localhost:8081/api/thong-ke` | Nginx chuyển được yêu cầu | HTTP 200, 4 giao dịch, tổng 350.000 ₫ |
| `https://web1.damngocson.id.vn/` | Website hồ sơ có thể mở | HTTP 200 |
| `https://web2.damngocson.id.vn/` | Website thống kê có thể mở | HTTP 200 |
| `https://web2.damngocson.id.vn/api/thong-ke` | API truy cập được qua Tunnel | HTTP 200, 4 giao dịch, tổng 350.000 ₫ |
| `https://web1.damngocson.id.vn/api/thong-ke` | Trang hồ sơ không định tuyến API | HTTP 404 |

Ba lần gọi API trả cùng số giao dịch và tổng tiền qua ba đường khác nhau. Kết quả HTTP 404 trên `web1` xác nhận API chỉ được chuyển tiếp từ virtual host của trang thống kê.

**Cách đọc kết quả Network và khoanh vùng lỗi**

Trong DevTools, cột Name hiển thị tên yêu cầu `thong-ke`, cột Status ghi mã HTTP và cột Type ghi loại `fetch`. Mục URL cho biết yêu cầu đi qua tên miền công khai nào. So sánh kết quả trong Network với tổng tiền hiển thị trên giao diện giúp xác nhận một lần bấm đã đi từ giao diện tới API rồi quay lại cập nhật bảng. Khi cần ghi lại một phản hồi hoàn chỉnh, có thể bật `Disable cache` lúc mở DevTools và bấm tải thêm một lần.

Nếu gọi trực tiếp `localhost:1880` thất bại, cần kiểm tra container Node-RED, luồng đã chạy và đường dẫn HTTP In. Nếu cổng 1880 trả JSON đúng nhưng cổng 8081 lỗi, phạm vi kiểm tra chuyển sang Nginx, đặc biệt là `location`, `proxy_pass` và tên dịch vụ trên mạng Compose. Nếu cả hai đường cục bộ thành công nhưng URL công khai lỗi, cần kiểm tra trạng thái Tunnel và route Cloudflare của `web2`. Cách kiểm tra từ trong ra ngoài giúp tránh thay đổi nhiều thành phần cùng lúc.

Một phép kiểm tra bổ sung là dùng đường dẫn API trên `web1`. Kết quả 404 phù hợp với thiết kế vì virtual host hồ sơ chỉ phục vụ nội dung tĩnh. Kết quả này, cùng với HTTP 200 trên đường dẫn tương ứng ở `web2`, cho thấy hai website có quy tắc định tuyến riêng. Ảnh JSON công khai và ảnh Network trong báo cáo ghi lại phần định tuyến thành công trên website thống kê.

Phép đối chiếu số tiền được thực hiện sau khi xác nhận kết nối. Kết quả trực tiếp từ Node-RED, qua Nginx cục bộ và qua HTTPS đều có bốn giao dịch và tổng 350.000 ₫. Việc các kết quả giống nhau cho thấy reverse proxy và Tunnel đã chuyển yêu cầu đến đúng luồng, còn giao diện đọc các trường đúng với cấu trúc của JSON.

### 3.5. Tổng kết và bài học kinh nghiệm

Lần dựng đầu gặp lỗi vì Docker Hub không có tag `nodered/node-red:4`. Đổi Dockerfile sang tag `4.1.0` thì dựng thành công. API qua Nginx trả cùng một tổng trên localhost và qua HTTPS.

Khi dựng image lỗi, cần kiểm tra tag trước. Đường dẫn API tương đối giúp dùng cùng một đoạn JavaScript trên localhost và tên miền thật.
