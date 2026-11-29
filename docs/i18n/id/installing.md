[← Kembali ke README](../../../README.md) · [Memulai →](../../getting-started.md)

# Memasang IPAForge

> **IPAForge masih dalam tahap alfa.** Build uji coba pertama ada di **[halaman Releases](https://github.com/IPAForge/ipaforge/releases)** sebagai pra-rilis. Aplikasinya berfungsi, tetapi masih ada bagian yang kasar, dan mohon [laporkan](#problems) jika ada yang rusak.

## Unduh

Dapatkan IPAForge dari **[halaman Releases](https://github.com/IPAForge/ipaforge/releases)**, dan hanya dari sana. Setiap rilis mencantumkan checksum SHA-256 semua filenya di `SHA256SUMS.txt`.

| Komputer Anda | File |
|---|---|
| **Mac dengan Apple silicon** (M1 dan yang lebih baru) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac dengan Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; juga berjalan di Windows on Arm) | `IPAForge-<version>-win-x64.exe`, atau `.msi` untuk pemasangan terkelola |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` berjalan di mana saja; `.deb` dan `.rpm` terintegrasi dengan pengelola paket Anda |

File `.zip`, `.blockmap`, dan `latest*.yml` dipakai untuk pembaruan otomatis; Anda tidak membutuhkannya.

### Memeriksa file unduhan

Setiap file memiliki tanda tangan di sebelahnya, `<file>.sigstore.json`, yang dibuat oleh alur kerja rilis dengan identitas GitHub-nya: tanda tangan ini membuktikan bahwa file dibangun oleh alur kerja repositori ini dari tag rilis, dan tidak berubah sejak saat itu. Dengan [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Rilis hingga 0.1.0-alpha.4 dibuat sebelum repositori dipindahkan ke organisasi IPAForge: untuk rilis tersebut, identitasnya diawali dengan `https://github.com/SirReaDy/ipaforge/`.

Aplikasi macOS itu sendiri ditandatangani dengan sertifikat milik IPAForge. Untuk memeriksa aplikasi yang Anda pasang:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Hasilnya harus persis:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Sidik jari SHA-256 sertifikat tersebut adalah `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Kedua pemeriksaan ini tidak menggantikan notarisasi Apple, jadi sistem Anda tetap bertanya sebelum pembukaan pertama (di bawah).

### Membuka IPAForge untuk pertama kali

IPAForge belum dinotarisasi oleh Apple atau ditandatangani dengan sertifikat Windows, jadi sistem Anda bertanya sekali sebelum membuka unduhan baru.

**macOS**

1. Buka DMG dan seret **IPAForge** ke **Applications**.
2. Buka IPAForge. macOS menampilkan *"IPAForge" Tidak Dibuka* karena Apple tidak dapat memeriksanya. Klik **Selesai** (bukan *Pindahkan ke Sampah*).
3. Buka **Pengaturan Sistem › Privasi & Keamanan** dan gulir ke bawah ke **Keamanan**. Di samping *"IPAForge" diblokir untuk melindungi Mac Anda*, klik **Tetap Buka**, lalu konfirmasikan dengan kata sandi atau Touch ID.
4. IPAForge terbuka, dan selanjutnya terbuka seperti biasa. Setiap versi baru yang Anda unduh akan bertanya sekali lagi.

Dari Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` melewati langkah 2 dan 3.

**Rantai kunci.** Saat pertama kali masuk, macOS bertanya apakah IPAForge boleh memakai *IPAForge Safe Storage*, item rantai kunci miliknya sendiri yang melindungi Apple ID tersimpan Anda (Chrome, VS Code, dan Slack menyimpan miliknya dengan cara yang sama). Klik **Selalu Izinkan**. Setiap rilis IPAForge ditandatangani dengan sertifikat IPAForge yang sama, jadi pembaruan tidak bertanya lagi. Dengan **Tolak**, IPAForge tetap berfungsi tetapi hanya menyimpan Apple ID sampai aplikasi ditutup, dan **Akun** akan memberi tahu hal itu.

**Windows.** SmartScreen menyatakan telah melindungi PC Anda: klik **Info lebih lanjut › Tetap jalankan**.

**Linux** tidak memeriksa tanda tangan; buat AppImage dapat dieksekusi (di bawah).

Mulai 0.1.0-alpha.4, IPAForge memperbarui dirinya sendiri: lihat [Memperbarui dan mencopot pemasangan](#updating-and-uninstalling).

## Sebelum memulai

1. **Sebuah Apple ID.** Akun gratis sudah cukup. Gunakan akun yang 2FA-nya dapat menampilkan kode di perangkat Apple (iPhone, iPad, atau Mac). Apple saat ini menolak verifikasi khusus SMS untuk aplikasi pihak ketiga.
2. **iPhone atau iPad Anda, dengan iOS 15 atau lebih baru dan kode sandi yang sudah diatur**, serta kabel USB yang dapat mentransfer data.
3. **Yang dibutuhkan komputer Anda untuk berkomunikasi dengan perangkat:**

| Sistem | Yang Anda butuhkan |
|---|---|
| **Windows** | **Apple Devices** dari Microsoft Store (atau iTunes dari apple.com), yang memasang Apple Mobile Device Service |
| **macOS** | Tidak ada tambahan |
| **Linux** | `usbmuxd`, mis. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; berjalan saat perangkat dicolokkan |

**Wi-Fi:** setelah perangkat pernah terhubung lewat kabel, IPAForge dapat memasang ke perangkat itu lewat Wi-Fi di jaringan yang sama, juga tanpa usbmuxd berjalan. Di macOS, izinkan **IPAForge** menemukan perangkat di jaringan lokal Anda saat diminta (Pengaturan Sistem › Privasi & Keamanan › Jaringan Lokal). Di Windows, izinkan IPAForge melewati firewall jika diminta.

## Pasang

### Windows
1. Jalankan `IPAForge-<version>-win-x64.exe` dan ikuti penginstal (pertama kali, **Info lebih lanjut › Tetap jalankan**).
2. Mulai IPAForge dari menu Start.

### macOS
1. Buka `IPAForge-<version>-mac-<arch>.dmg` dan seret **IPAForge** ke **Applications**.
2. Mulai dari Applications (pertama kali, izinkan seperti dijelaskan di atas).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, lalu jalankan.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Pertama kali dijalankan

Mulailah di **Pasang**: halaman ini memberi tahu apa yang perlu diperbaiki lebih dulu, satu per satu (penyiapan awal yang dipandu hadir di rilis berikutnya):

1. **Hubungkan perangkat Anda** dan ketuk **Percayai** di perangkat. Buka kunci perangkat terlebih dahulu.
2. **Mode Developer** (iOS 16 dan yang lebih baru): IPAForge memunculkan sakelarnya di **Pengaturan › Privasi & Keamanan**. Aktifkan, dan perangkat akan restart.
3. **Masuk dengan Apple ID Anda** dan masukkan kode yang tampil di perangkat tepercaya Anda.
4. **Pilih tim Anda**, jika Apple ID Anda memiliki lebih dari satu.
5. **Pilih yang akan dipasang:** SideStore, LiveContainer + SideStore, atau file `.ipa` Anda sendiri.

Setelah memasang SideStore:
- **Percayai profil developer:** **Pengaturan › Umum › VPN & Manajemen Perangkat**.
- **Pasang LocalDevVPN** dari App Store; SideStore memakainya untuk menyegarkan aplikasi.
- Buka SideStore dan masuk.

IPAForge menempatkan file pairing dan sertifikat yang dibutuhkan SideStore secara otomatis.

## Memperbarui dan mencopot pemasangan

- **Pembaruan:** IPAForge memeriksa versi baru setiap kali dibuka.
  - **Aplikasi macOS, `.exe` Windows, dan AppImage memperbarui dirinya sendiri.** Saat versi baru diunduh dan dipasang, IPAForge menampilkan kemajuannya, lalu terbuka lagi dengan sendirinya, dan **Yang baru** menjelaskan apa yang berubah. Jika offline, aplikasi terbuka apa adanya dan memeriksa lagi lain kali. Jika unduhan gagal, Anda dapat **Coba lagi**, membuka halaman rilis, atau sementara memakai versi yang ada.
  - **Paket `.msi`, `.deb`, dan `.rpm` tidak dapat memperbarui dirinya sendiri.** IPAForge memberi tahu bahwa versi baru telah rilis dan menyebutkan file yang perlu diunduh. Pasang di atas versi yang ada: Apple ID, aplikasi, dan pengaturan Anda tetap ada.
  - **Setiap pembaruan diperiksa sebelum dipasang.** Filenya harus membawa tanda tangan Sigstore yang dibuat alur kerja rilis IPAForge untuk versi tersebut. File yang diubah setelah rilis, atau tidak diterbitkan olehnya, ditolak.
  - **Yang baru** di bagian bawah bilah sisi mencantumkan perubahan di setiap versi. Catatan rilis berbahasa Inggris.
- **Proxy perusahaan dan server Anda sendiri:** IPAForge memercayai sertifikat yang dipercaya sistem Anda, selain sertifikatnya sendiri. Jika perusahaan Anda memeriksa HTTPS, atau Anda menjalankan server anisette dengan otoritas sertifikat sendiri, tambahkan sertifikatnya ke penyimpanan sistem (Akses Rantai Kunci di macOS, pengelola sertifikat di Windows, `/usr/local/share/ca-certificates` di Linux).
- **Mencopot pemasangan:**
  - **Windows:** Pengaturan › Aplikasi;
  - **macOS:** seret IPAForge ke Sampah;
  - **Linux:** hapus AppImage atau paketnya.
- **Akun tersimpan Anda** disimpan di rantai kunci sistem. Keluarkan akun tersebut di **Kelola → Akun** sebelum mencopot pemasangan jika Anda ingin menghapusnya.

## Ada masalah?

- [Perangkat](../../device.md) menjelaskan galat perangkat, dan [Akun Apple](../../apple-account.md) menjelaskan galat masuk. Setiap pesan galat menyebutkan kodenya.
- Masih buntu? [Buka issue](https://github.com/IPAForge/ipaforge/issues/new/choose) beserta kode galatnya. **Jangan pernah mengunggah** kata sandi Apple ID, kode verifikasi, file pairing, sertifikat, atau UDID perangkat Anda.
