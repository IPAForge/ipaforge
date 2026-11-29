[← Kembali ke README](../../../README.md) · [Bermula →](../../getting-started.md)

# Memasang IPAForge

> **IPAForge berada dalam peringkat alfa.** Binaan ujian pertama terdapat di **[halaman Releases](https://github.com/IPAForge/ipaforge/releases)** sebagai pra-keluaran. Ia berfungsi, tetapi jangkakan beberapa kekurangan, dan sila [laporkan](#problems) apa yang rosak.

## Muat turun

Dapatkan IPAForge daripada **[halaman Releases](https://github.com/IPAForge/ipaforge/releases)**, dan hanya dari sana. Setiap keluaran menyenaraikan checksum SHA-256 bagi fail-failnya dalam `SHA256SUMS.txt`.

| Komputer anda | Fail |
|---|---|
| **Mac dengan Apple silicon** (M1 dan seterusnya) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac dengan Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; turut berjalan pada Windows on Arm) | `IPAForge-<version>-win-x64.exe`, atau `.msi` untuk pemasangan terurus |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` berjalan di mana-mana; `.deb` dan `.rpm` bersepadu dengan pengurus pakej anda |

Fail `.zip`, `.blockmap` dan `latest*.yml` adalah untuk kemas kini automatik; anda tidak memerlukannya.

### Menyemak muat turun

Setiap fail mempunyai tandatangan di sebelahnya, `<file>.sigstore.json`, yang dibuat oleh aliran kerja keluaran dengan identiti GitHub-nya: ia membuktikan fail itu dibina oleh aliran kerja repositori ini daripada tag keluaran, dan tidak berubah sejak itu. Dengan [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Keluaran hingga 0.1.0-alpha.4 dibuat sebelum repositori berpindah ke organisasi IPAForge: bagi keluaran tersebut, identiti bermula dengan `https://github.com/SirReaDy/ipaforge/`.

Aplikasi macOS itu sendiri ditandatangani dengan sijil IPAForge sendiri. Untuk menyemak aplikasi yang anda pasang:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Ia mesti mencetak dengan tepat:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Cap jari SHA-256 sijil itu ialah `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Kedua-dua semakan ini tidak menggantikan notarisasi Apple, jadi sistem anda tetap bertanya sebelum pembukaan pertama (di bawah).

### Membuka IPAForge buat kali pertama

IPAForge belum dinotarisasi oleh Apple atau ditandatangani dengan sijil Windows, jadi sistem anda bertanya sekali sebelum membuka muat turun baharu.

**macOS**

1. Buka DMG dan seret **IPAForge** ke dalam **Applications**.
2. Buka IPAForge. macOS memaparkan *"IPAForge" Not Opened* kerana Apple tidak dapat menyemaknya. Klik **Done** (bukan *Move to Bin*).
3. Buka **System Settings › Privacy & Security** dan tatal ke bawah ke **Security**. Di sebelah *"IPAForge" was blocked to protect your Mac*, klik **Open Anyway**, kemudian sahkan dengan kata laluan atau Touch ID anda.
4. IPAForge terbuka, dan selepas itu ia dibuka seperti biasa. Setiap versi baharu yang anda muat turun bertanya sekali lagi.

Daripada Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` melangkau langkah 2 dan 3.

**Rantai kunci (keychain).** Kali pertama anda log masuk, macOS bertanya sama ada IPAForge boleh menggunakan *IPAForge Safe Storage*, item rantai kunci miliknya sendiri yang melindungi Apple ID anda yang disimpan (Chrome, VS Code dan Slack menyimpan milik mereka dengan cara yang sama). Klik **Always Allow**. Setiap keluaran IPAForge ditandatangani dengan sijil IPAForge yang sama, jadi kemas kini tidak bertanya lagi. Dengan **Deny**, IPAForge masih berfungsi tetapi menyimpan Apple ID hanya sehingga ia ditutup, dan **Akaun** memberitahu perkara itu.

**Windows.** SmartScreen memaklumkan ia telah melindungi PC anda: klik **More info › Run anyway**.

**Linux** tidak menyemak tandatangan; jadikan AppImage boleh dilaksanakan (di bawah).

Mulai 0.1.0-alpha.4, IPAForge mengemas kini dirinya sendiri: lihat [Mengemas kini dan menyahpasang](#updating-and-uninstalling).

## Sebelum anda bermula

1. **Sebuah Apple ID.** Akaun percuma berfungsi. Gunakan akaun yang 2FA-nya boleh menunjukkan kod pada peranti Apple (iPhone, iPad atau Mac). Apple pada masa ini menolak pengesahan melalui SMS sahaja untuk aplikasi pihak ketiga.
2. **iPhone atau iPad anda, dengan iOS 15 atau lebih baharu dan kod laluan ditetapkan**, serta kabel USB yang membawa data.
3. **Apa yang diperlukan komputer anda untuk berhubung dengan peranti:**

| Sistem | Apa yang anda perlukan |
|---|---|
| **Windows** | **Apple Devices** daripada Microsoft Store (atau iTunes daripada apple.com), yang memasang Apple Mobile Device Service |
| **macOS** | Tiada yang tambahan |
| **Linux** | `usbmuxd`, cth. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; ia bermula apabila peranti dipalamkan |

**Wi-Fi:** setelah peranti disambungkan dengan kabel, IPAForge boleh memasang ke atasnya melalui Wi-Fi pada rangkaian yang sama, juga tanpa usbmuxd berjalan. Pada macOS, benarkan **IPAForge** mencari peranti pada rangkaian setempat anda apabila diminta (System Settings › Privacy & Security › Local Network). Pada Windows, benarkan IPAForge melalui tembok api jika diminta.

## Pasang

### Windows
1. Jalankan `IPAForge-<version>-win-x64.exe` dan ikuti pemasang (kali pertama, **More info › Run anyway**).
2. Mulakan IPAForge daripada menu Start.

### macOS
1. Buka `IPAForge-<version>-mac-<arch>.dmg` dan seret **IPAForge** ke dalam **Applications**.
2. Mulakannya daripada Applications (kali pertama, benarkannya seperti diterangkan di atas).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, kemudian jalankannya.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Larian pertama

Mulakan pada **Pasang**: ia memberitahu apa yang perlu dibaiki dahulu, satu demi satu (persediaan larian pertama berpandu akan hadir dalam keluaran akan datang):

1. **Sambungkan peranti anda** dan ketik **Trust** padanya. Buka kuncinya dahulu.
2. **Developer Mode** (iOS 16 dan lebih baharu): IPAForge menjadikan suisnya muncul dalam **Settings › Privacy & Security**. Hidupkannya, dan peranti dimulakan semula.
3. **Log masuk dengan Apple ID anda** dan masukkan kod yang dipaparkan pada peranti dipercayai anda.
4. **Pilih pasukan anda**, jika Apple ID anda mempunyai lebih daripada satu.
5. **Pilih apa yang hendak dipasang:** SideStore, LiveContainer + SideStore, atau fail `.ipa` anda sendiri.

Selepas memasang SideStore:
- **Percayai profil pembangun:** **Settings › General › VPN & Device Management**.
- **Pasang LocalDevVPN** daripada App Store; SideStore menggunakannya untuk menyegarkan aplikasi.
- Buka SideStore dan log masuk.

IPAForge meletakkan fail pasangan (pairing) dan sijil yang diperlukan SideStore secara automatik.

## Mengemas kini dan menyahpasang

- **Kemas kini:** IPAForge menyemak versi baharu setiap kali ia dibuka.
  - **Aplikasi macOS, `.exe` Windows dan AppImage mengemas kini sendiri.** Semasa versi baharu dimuat turun dan dipasang, IPAForge menunjukkan kemajuannya, kemudian dibuka semula dengan sendirinya, dan **Apa yang baharu** menyatakan apa yang berubah. Jika ia luar talian, ia dibuka seperti sedia ada dan menyemak semula pada kali berikutnya. Jika muat turun gagal, anda boleh **Cuba lagi**, membuka halaman keluaran, atau menggunakan versi yang anda ada buat sementara waktu.
  - **Pakej `.msi`, `.deb` dan `.rpm` tidak boleh mengemas kini sendiri.** IPAForge memaklumkan versi baharu telah dikeluarkan dan menamakan fail yang perlu dimuat turun. Pasangnya di atas yang sedia ada: Apple ID, aplikasi dan tetapan anda kekal.
  - **Setiap kemas kini disemak sebelum dipasang.** Failnya mesti membawa tandatangan Sigstore yang dibuat oleh aliran kerja keluaran IPAForge untuk versi itu. Fail yang diubah selepas keluaran, atau tidak diterbitkan olehnya, ditolak.
  - **Apa yang baharu** di bahagian bawah bar sisi menyenaraikan perubahan dalam setiap versi. Nota keluaran adalah dalam bahasa Inggeris.
- **Proksi syarikat dan pelayan anda sendiri:** IPAForge mempercayai sijil yang dipercayai sistem anda, serta sijilnya sendiri. Jika syarikat anda memeriksa HTTPS, atau anda menjalankan pelayan anisette dengan pihak berkuasa sijil anda sendiri, tambahkan sijilnya ke stor sistem (Keychain Access pada macOS, pengurus sijil pada Windows, `/usr/local/share/ca-certificates` pada Linux).
- **Nyahpasang:**
  - **Windows:** Settings › Apps;
  - **macOS:** seret IPAForge ke Bin;
  - **Linux:** buang AppImage atau pakej.
- **Akaun tersimpan anda** disimpan dalam rantai kunci sistem. Log keluarkannya dalam **Urus → Akaun** sebelum menyahpasang jika anda mahu ia dipadam.

## Masalah?

- [Peranti](../../device.md) menerangkan ralat peranti, dan [Akaun Apple](../../apple-account.md) menerangkan ralat log masuk. Setiap mesej ralat menyebut kodnya.
- Masih buntu? [Buka isu](https://github.com/IPAForge/ipaforge/issues/new/choose) dengan kod ralat. **Jangan sekali-kali siarkan** kata laluan Apple ID, kod pengesahan, fail pasangan, sijil atau UDID peranti anda.
