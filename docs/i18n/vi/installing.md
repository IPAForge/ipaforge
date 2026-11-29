[← Quay lại README](../../../README.md) · [Bắt đầu →](../../getting-started.md)

# Cài đặt IPAForge

> **IPAForge đang ở giai đoạn alpha.** Các bản dựng thử nghiệm đầu tiên có trên **[trang Releases](https://github.com/IPAForge/ipaforge/releases)** dưới dạng bản phát hành thử nghiệm (pre-release). Chúng hoạt động được, nhưng hãy chuẩn bị gặp một số điểm chưa hoàn thiện, và nếu có gì hỏng, vui lòng [báo cáo](#problems).

## Tải xuống

Hãy tải IPAForge từ **[trang Releases](https://github.com/IPAForge/ipaforge/releases)**, và chỉ từ đó. Mỗi bản phát hành liệt kê mã kiểm tra SHA-256 của các tệp trong `SHA256SUMS.txt`.

| Máy tính của bạn | Tệp |
|---|---|
| **Mac dùng Apple silicon** (M1 trở lên) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac dùng Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; cũng chạy được trên Windows on Arm) | `IPAForge-<version>-win-x64.exe`, hoặc `.msi` cho các bản cài đặt được quản lý |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` chạy ở mọi nơi; `.deb` và `.rpm` tích hợp với trình quản lý gói của bạn |

Các tệp `.zip`, `.blockmap` và `latest*.yml` dùng cho cập nhật tự động; bạn không cần đến chúng.

### Kiểm tra bản tải xuống

Mỗi tệp đều có một chữ ký đi kèm, `<file>.sigstore.json`, do quy trình phát hành tạo ra bằng danh tính GitHub của nó: chữ ký chứng minh tệp được quy trình của kho mã này dựng từ thẻ phát hành và không bị thay đổi kể từ đó. Với [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Các bản phát hành đến 0.1.0-alpha.4 được tạo trước khi kho mã chuyển sang tổ chức IPAForge: với các bản đó, danh tính bắt đầu bằng `https://github.com/SirReaDy/ipaforge/`.

Bản thân ứng dụng macOS được ký bằng chứng chỉ riêng của IPAForge. Để kiểm tra ứng dụng bạn đã cài:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Kết quả phải in ra chính xác:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Vân tay SHA-256 của chứng chỉ là `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Cả hai cách kiểm tra đều không thay thế được việc Apple công chứng (notarisation), nên hệ thống vẫn sẽ hỏi bạn trước lần mở đầu tiên (xem bên dưới).

### Mở IPAForge lần đầu

IPAForge chưa được Apple công chứng hay ký bằng chứng chỉ Windows, nên hệ thống sẽ hỏi bạn một lần trước khi mở một bản tải xuống mới.

**macOS**

1. Mở tệp DMG và kéo **IPAForge** vào **Applications**.
2. Mở IPAForge. macOS báo *"IPAForge" Not Opened* vì Apple không thể kiểm tra ứng dụng. Nhấp **Done** (không phải *Move to Bin*).
3. Mở **System Settings › Privacy & Security** và cuộn xuống **Security**. Cạnh dòng *"IPAForge" was blocked to protect your Mac*, nhấp **Open Anyway**, rồi xác nhận bằng mật khẩu hoặc Touch ID.
4. IPAForge sẽ mở, và từ đó trở đi mở bình thường. Mỗi phiên bản mới bạn tải xuống sẽ hỏi lại một lần.

Từ Terminal, lệnh `xattr -dr com.apple.quarantine /Applications/IPAForge.app` cho phép bỏ qua bước 2 và 3.

**Chuỗi khóa (keychain).** Lần đầu bạn đăng nhập, macOS sẽ hỏi IPAForge có được dùng *IPAForge Safe Storage* hay không, đó là mục chuỗi khóa riêng của nó để bảo vệ các Apple ID đã lưu (Chrome, VS Code và Slack cũng lưu của chúng theo cách này). Nhấp **Always Allow**. Mọi bản phát hành IPAForge đều được ký bằng cùng một chứng chỉ IPAForge, nên các bản cập nhật sẽ không hỏi lại. Nếu chọn **Deny**, IPAForge vẫn hoạt động nhưng chỉ giữ Apple ID cho đến khi thoát, và **Tài khoản** sẽ cho bạn biết điều đó.

**Windows.** SmartScreen báo đã bảo vệ PC của bạn: nhấp **More info › Run anyway**.

**Linux** không kiểm tra chữ ký; hãy cấp quyền thực thi cho AppImage (xem bên dưới).

Từ 0.1.0-alpha.4 trở đi, IPAForge tự cập nhật: xem [Cập nhật và gỡ cài đặt](#updating-and-uninstalling).

## Trước khi bắt đầu

1. **Một Apple ID.** Tài khoản miễn phí là đủ. Hãy dùng tài khoản có 2FA hiển thị được mã trên một thiết bị Apple (iPhone, iPad hoặc Mac). Hiện Apple từ chối xác minh chỉ bằng SMS đối với ứng dụng của bên thứ ba.
2. **iPhone hoặc iPad của bạn, chạy iOS 15 trở lên, đã đặt mật mã**, và một cáp USB có hỗ trợ truyền dữ liệu.
3. **Máy tính của bạn cần gì để giao tiếp với thiết bị:**

| Hệ thống | Bạn cần |
|---|---|
| **Windows** | **Apple Devices** từ Microsoft Store (hoặc iTunes từ apple.com), bộ này cài Apple Mobile Device Service |
| **macOS** | Không cần thêm gì |
| **Linux** | `usbmuxd`, ví dụ `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; nó tự khởi động khi cắm thiết bị |

**Wi-Fi:** sau khi một thiết bị đã được kết nối bằng cáp, IPAForge có thể cài đặt lên nó qua Wi-Fi trong cùng mạng, kể cả khi usbmuxd không chạy. Trên macOS, hãy cho phép **IPAForge** tìm thiết bị trên mạng cục bộ khi được hỏi (System Settings › Privacy & Security › Local Network). Trên Windows, hãy cho phép IPAForge qua tường lửa nếu được hỏi.

## Cài đặt

### Windows
1. Chạy `IPAForge-<version>-win-x64.exe` và làm theo trình cài đặt (lần đầu, chọn **More info › Run anyway**).
2. Khởi động IPAForge từ menu Start.

### macOS
1. Mở `IPAForge-<version>-mac-<arch>.dmg` và kéo **IPAForge** vào **Applications**.
2. Khởi động từ Applications (lần đầu, hãy cho phép như mô tả ở trên).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, rồi chạy nó.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Lần chạy đầu tiên

Bắt đầu ở trang **Cài đặt**: trang này cho biết cần khắc phục gì trước, từng việc một (phần thiết lập hướng dẫn cho lần chạy đầu sẽ có trong một bản phát hành sau):

1. **Kết nối thiết bị của bạn** và chạm **Trust** trên đó. Hãy mở khóa thiết bị trước.
2. **Developer Mode** (iOS 16 trở lên): IPAForge làm cho công tắc xuất hiện trong **Settings › Privacy & Security**. Hãy bật nó, và thiết bị sẽ khởi động lại.
3. **Đăng nhập bằng Apple ID của bạn** và nhập mã hiển thị trên thiết bị đáng tin cậy của bạn.
4. **Chọn nhóm của bạn**, nếu Apple ID của bạn có nhiều hơn một nhóm.
5. **Chọn nội dung cần cài đặt:** SideStore, LiveContainer + SideStore, hoặc các tệp `.ipa` của riêng bạn.

Sau khi cài đặt SideStore:
- **Tin cậy hồ sơ nhà phát triển:** **Settings › General › VPN & Device Management**.
- **Cài LocalDevVPN** từ App Store; SideStore dùng nó để làm mới ứng dụng.
- Mở SideStore và đăng nhập.

IPAForge tự động đặt tệp ghép nối và chứng chỉ mà SideStore cần.

## Cập nhật và gỡ cài đặt

- **Cập nhật:** IPAForge kiểm tra phiên bản mới mỗi lần mở.
  - **Ứng dụng macOS, tệp `.exe` của Windows và AppImage tự cập nhật.** Trong khi phiên bản mới được tải xuống và cài đặt, IPAForge hiển thị tiến độ, sau đó tự mở lại, và **Có gì mới** cho biết những gì đã thay đổi. Nếu đang ngoại tuyến, nó mở như hiện có và kiểm tra lại lần sau. Nếu tải xuống thất bại, bạn có thể **Thử lại**, mở trang phát hành, hoặc tạm dùng phiên bản đang có.
  - **Các gói `.msi`, `.deb` và `.rpm` không thể tự cập nhật.** IPAForge cho biết đã có phiên bản mới và nêu tên tệp cần tải. Hãy cài nó đè lên bản đang có: Apple ID, ứng dụng và cài đặt của bạn được giữ nguyên.
  - **Mọi bản cập nhật đều được kiểm tra trước khi cài.** Tệp của nó phải mang chữ ký Sigstore mà quy trình phát hành của IPAForge tạo cho phiên bản đó. Tệp bị thay đổi sau khi phát hành, hoặc không do quy trình đó công bố, sẽ bị từ chối.
  - **Có gì mới** ở cuối thanh bên liệt kê các thay đổi của mọi phiên bản. Ghi chú phát hành bằng tiếng Anh.
- **Proxy công ty và máy chủ của riêng bạn:** IPAForge tin cậy các chứng chỉ mà hệ thống của bạn tin cậy, cùng với chứng chỉ của chính nó. Nếu công ty bạn kiểm tra HTTPS, hoặc bạn chạy máy chủ anisette với tổ chức cấp chứng chỉ riêng, hãy thêm chứng chỉ của nó vào kho của hệ thống (Keychain Access trên macOS, trình quản lý chứng chỉ trên Windows, `/usr/local/share/ca-certificates` trên Linux).
- **Gỡ cài đặt:**
  - **Windows:** Settings › Apps;
  - **macOS:** kéo IPAForge vào Thùng rác;
  - **Linux:** xóa AppImage hoặc gói đã cài.
- **Các tài khoản đã lưu của bạn** được giữ trong chuỗi khóa của hệ thống. Hãy đăng xuất chúng trong **Quản lý → Tài khoản** trước khi gỡ cài đặt nếu bạn muốn xóa chúng.

## Gặp sự cố?

- [Thiết bị](../../device.md) giải thích các lỗi thiết bị, và [Tài khoản Apple](../../apple-account.md) giải thích các lỗi đăng nhập. Mỗi thông báo lỗi đều nêu mã lỗi của nó.
- Vẫn chưa được? [Mở một issue](https://github.com/IPAForge/ipaforge/issues/new/choose) kèm mã lỗi. **Tuyệt đối không đăng** mật khẩu Apple ID, mã xác minh, tệp ghép nối, chứng chỉ hay UDID của thiết bị.
