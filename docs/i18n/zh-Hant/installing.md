[← 返回 README](../../../README.md) · [開始使用 →](../../getting-started.md)

# 安裝 IPAForge

> **IPAForge 目前處於 alpha 階段。** 最初的測試版本以預先發行版的形式放在 **[Releases 頁面](https://github.com/IPAForge/ipaforge/releases)**。它們可以運作，但請預期會有一些粗糙之處，若有問題也歡迎[回報](#problems)。

## 下載

請從 **[Releases 頁面](https://github.com/IPAForge/ipaforge/releases)** 取得 IPAForge，而且只從那裡下載。每個版本都會在 `SHA256SUMS.txt` 中列出其檔案的 SHA-256 校驗碼。

| 你的電腦 | 檔案 |
|---|---|
| **搭載 Apple 晶片的 Mac**（M1 及更新機型） | `IPAForge-<version>-mac-arm64.dmg` |
| **搭載 Intel 的 Mac** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11**（x64；也可在 Windows on Arm 上執行） | `IPAForge-<version>-win-x64.exe`，受管理的安裝可使用 `.msi` |
| **Linux**（x64、arm64） | `IPAForge-<version>-linux-*.AppImage` 可在任何地方執行；`.deb` 與 `.rpm` 可整合到你的套件管理員 |

`.zip`、`.blockmap` 和 `latest*.yml` 檔案供自動更新使用，你不需要它們。

### 驗證下載的檔案

每個檔案旁邊都有一個簽章 `<file>.sigstore.json`，由發行工作流程以其 GitHub 身分建立：它證明該檔案是由此儲存庫的工作流程從發行標籤建置，且之後未被更動。使用 [cosign](https://docs.sigstore.dev/cosign/system_config/installation/)：

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

0.1.0-alpha.4 以前的版本是在儲存庫移至 IPAForge 組織之前建立的：這些版本的身分以 `https://github.com/SirReaDy/ipaforge/` 開頭。

macOS App 本身以 IPAForge 自己的憑證簽署。若要檢查你安裝的 App：

```sh
codesign -d -r- /Applications/IPAForge.app
```

它必須完整輸出：

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

（憑證的 SHA-256 指紋為 `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`。）

這兩項檢查都無法取代 Apple 的公證，因此系統在第一次開啟前仍會詢問你（見下文）。

### 第一次開啟 IPAForge

IPAForge 尚未經過 Apple 公證，也尚未以 Windows 憑證簽署，因此系統在開啟新下載的檔案前會詢問你一次。

**macOS**

1. 開啟 DMG，將 **IPAForge** 拖移到 **Applications**。
2. 開啟 IPAForge。macOS 會顯示 *"IPAForge" Not Opened*，因為 Apple 無法檢查它。點按 **Done**（不要選 *Move to Bin*）。
3. 開啟 **System Settings › Privacy & Security**，向下捲動到 **Security**。在 *"IPAForge" was blocked to protect your Mac* 旁邊，點按 **Open Anyway**，然後以密碼或 Touch ID 確認。
4. IPAForge 會開啟，之後便能正常開啟。你每下載一個新版本，都會再詢問一次。

在 Terminal 中，執行 `xattr -dr com.apple.quarantine /Applications/IPAForge.app` 即可略過步驟 2 和 3。

**鑰匙圈。** 你第一次登入時，macOS 會詢問 IPAForge 是否可以使用 *IPAForge Safe Storage*，這是它自己的鑰匙圈項目，用來保護你儲存的 Apple ID（Chrome、VS Code 和 Slack 也以同樣方式保存它們的項目）。請點按 **Always Allow**。每個 IPAForge 版本都以同一個 IPAForge 憑證簽署，因此更新時不會再次詢問。若選擇 **Deny**，IPAForge 仍可運作，但只會在結束前保留 Apple ID，**帳號**頁面也會說明這一點。

**Windows。** SmartScreen 會顯示它已保護你的電腦：點按 **More info › Run anyway**。

**Linux** 不檢查簽章；請讓 AppImage 可執行（見下文）。

從 0.1.0-alpha.4 起，IPAForge 會自行更新：請參閱[更新與解除安裝](#updating-and-uninstalling)。

## 開始之前

1. **一個 Apple ID。** 免費帳號即可。請使用能在 Apple 裝置（iPhone、iPad 或 Mac）上顯示驗證碼的雙重認證帳號。Apple 目前不接受第三方 App 僅以簡訊驗證。
2. **你的 iPhone 或 iPad，執行 iOS 15 或更新版本，且已設定密碼**，以及一條可傳輸資料的 USB 傳輸線。
3. **你的電腦與裝置通訊所需的項目：**

| 系統 | 你需要什麼 |
|---|---|
| **Windows** | 來自 Microsoft Store 的 **Apple Devices**（或 apple.com 的 iTunes），它會安裝 Apple Mobile Device Service |
| **macOS** | 不需要額外項目 |
| **Linux** | `usbmuxd`，例如 `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`；它會在插入裝置時啟動 |

**Wi-Fi：** 裝置一旦以傳輸線連接過，IPAForge 就能透過同一網路的 Wi-Fi 安裝到該裝置，即使 usbmuxd 沒有執行也可以。在 macOS 上，系統詢問時請允許 **IPAForge** 尋找本地網路上的裝置（System Settings › Privacy & Security › Local Network）。在 Windows 上，若被詢問，請允許 IPAForge 通過防火牆。

## 安裝

### Windows
1. 執行 `IPAForge-<version>-win-x64.exe` 並依照安裝程式操作（第一次請選 **More info › Run anyway**）。
2. 從「開始」功能表啟動 IPAForge。

### macOS
1. 開啟 `IPAForge-<version>-mac-<arch>.dmg`，將 **IPAForge** 拖移到 **Applications**。
2. 從 Applications 啟動（第一次請依上文所述允許它）。

### Linux
- **AppImage：** `chmod +x IPAForge-<version>-linux-*.AppImage`，然後執行它。
- **Debian/Ubuntu：** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE：** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## 首次執行

從**安裝**頁面開始：它會告訴你要先修正什麼，一次一件事（引導式的首次執行設定將在之後的版本推出）：

1. **連接你的裝置**，並在裝置上點一下 **Trust**。請先將它解鎖。
2. **Developer Mode**（iOS 16 及更新版本）：IPAForge 會讓開關出現在 **Settings › Privacy & Security** 中。請將它開啟，裝置會重新啟動。
3. **使用你的 Apple ID 登入**，並輸入你的信任裝置上顯示的驗證碼。
4. 若你的 Apple ID 有多個團隊，請**選擇你的團隊**。
5. **選擇要安裝的項目：** SideStore、LiveContainer + SideStore，或你自己的 `.ipa` 檔案。

安裝 SideStore 之後：
- **信任開發者描述檔：** **Settings › General › VPN & Device Management**。
- 從 App Store **安裝 LocalDevVPN**；SideStore 用它來重新整理 App。
- 開啟 SideStore 並登入。

IPAForge 會自動放置 SideStore 所需的配對檔案和憑證。

## 更新與解除安裝

- **更新：** IPAForge 每次開啟時都會檢查是否有新版本。
  - **macOS App、Windows `.exe` 和 AppImage 會自行更新。** 新版本下載和安裝期間，IPAForge 會顯示進度，然後自動重新開啟，**新內容**會說明有哪些變更。若處於離線狀態，它會照現狀開啟，並於下次再檢查。若下載失敗，你可以**再試一次**、開啟版本頁面，或暫時繼續使用目前的版本。
  - **`.msi`、`.deb` 和 `.rpm` 套件無法自行更新。** IPAForge 會告知已有新版本，並指出要下載的檔案。請直接覆蓋安裝在現有版本上：你的 Apple ID、App 和設定都會保留。
  - **每次更新在安裝前都會經過檢查。** 其檔案必須帶有 IPAForge 發行工作流程為該版本建立的 Sigstore 簽章。發行後被更動、或並非由它發布的檔案會被拒絕。
  - 側邊欄底部的**新內容**列出每個版本的變更。版本說明為英文。
- **公司 Proxy 與你自己的伺服器：** IPAForge 除了信任自己的憑證外，也信任你的系統所信任的憑證。若你的公司會檢查 HTTPS，或你執行的 anisette 伺服器使用自己的憑證授權單位，請將其憑證加入系統的憑證儲存區（macOS 上是 Keychain Access，Windows 上是憑證管理員，Linux 上是 `/usr/local/share/ca-certificates`）。
- **解除安裝：**
  - **Windows：** Settings › Apps；
  - **macOS：** 將 IPAForge 拖移到垃圾桶；
  - **Linux：** 移除 AppImage 或套件。
- **你儲存的帳號**保存在系統鑰匙圈中。若想移除它們，請在解除安裝前於**管理 → 帳號**中將其登出。

## 遇到問題？

- [裝置](../../device.md)說明裝置錯誤，[Apple 帳號](../../apple-account.md)說明登入錯誤。每則錯誤訊息都會標明其代碼。
- 仍然卡住了？請附上錯誤代碼[開啟 issue](https://github.com/IPAForge/ipaforge/issues/new/choose)。**切勿張貼**你的 Apple ID 密碼、驗證碼、配對檔案、憑證或裝置 UDID。
