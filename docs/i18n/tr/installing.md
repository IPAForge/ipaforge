[← README’ye dön](../../../README.md) · [Başlarken →](../../getting-started.md)

# IPAForge’u yükleme

> **IPAForge alfa aşamasındadır.** İlk deneme sürümleri, ön sürüm olarak **[Releases sayfasında](https://github.com/IPAForge/ipaforge/releases)** yer alır. Çalışırlar, ancak pürüzler olabilir; bozulan bir şey olursa lütfen [bildirin](#problems).

## İndirme

IPAForge’u **[Releases sayfasından](https://github.com/IPAForge/ipaforge/releases)** edinin ve yalnızca oradan. Her sürüm, dosyalarının SHA-256 sağlama toplamlarını `SHA256SUMS.txt` içinde listeler.

| Bilgisayarınız | Dosya |
|---|---|
| **Apple silicon’lı Mac** (M1 ve sonrası) | `IPAForge-<version>-mac-arm64.dmg` |
| **Intel’li Mac** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; Windows on Arm üzerinde de çalışır) | `IPAForge-<version>-win-x64.exe` veya yönetilen kurulumlar için `.msi` |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` her yerde çalışır; `.deb` ve `.rpm` paket yöneticinizle bütünleşir |

`.zip`, `.blockmap` ve `latest*.yml` dosyaları otomatik güncellemeler içindir; bunlara ihtiyacınız yok.

### Bir indirmeyi doğrulama

Her dosyanın yanında bir imza bulunur, `<file>.sigstore.json`. Bunu sürüm iş akışı kendi GitHub kimliğiyle oluşturur: dosyanın bu deponun iş akışı tarafından sürüm etiketinden derlendiğini ve o zamandan beri değişmediğini kanıtlar. [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) ile:

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

0.1.0-alpha.4’e kadar olan sürümler, depo IPAForge organizasyonuna taşınmadan önce yapıldı: bunlarda kimlik `https://github.com/SirReaDy/ipaforge/` ile başlar.

macOS uygulamasının kendisi IPAForge’un kendi sertifikasıyla imzalanır. Yüklediğiniz uygulamayı denetlemek için:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Çıktı tam olarak şu olmalıdır:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Sertifikanın SHA-256 parmak izi `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD` değeridir.)

Bu denetimlerin hiçbiri Apple’ın noter onayının (notarisation) yerini tutmaz, bu yüzden sisteminiz ilk açılıştan önce yine de sorar (aşağıda).

### IPAForge’u ilk kez açma

IPAForge henüz Apple tarafından noter onayından geçmedi ve bir Windows sertifikasıyla imzalanmadı; bu yüzden sisteminiz yeni indirilen bir dosyayı açmadan önce bir kez sorar.

**macOS**

1. DMG’yi açın ve **IPAForge**’u **Uygulamalar**’a sürükleyin.
2. IPAForge’u açın. macOS, Apple denetleyemediği için *“IPAForge” açılmadı* der. **Bitti**’ye tıklayın (*Çöp Sepeti’ne Taşı*’ya değil).
3. **Sistem Ayarları › Gizlilik ve Güvenlik**’i açın ve **Güvenlik** bölümüne kadar aşağı kaydırın. *“IPAForge” Mac’inizi korumak için engellendi* yazısının yanındaki **Yine de Aç**’a tıklayın, ardından parolanızla veya Touch ID ile onaylayın.
4. IPAForge açılır ve bundan sonra normal şekilde açılır. İndirdiğiniz her yeni sürüm bir kez daha sorar.

Terminal’den `xattr -dr com.apple.quarantine /Applications/IPAForge.app` komutu 2. ve 3. adımları atlar.

**Anahtar zinciri.** İlk oturum açışınızda macOS, IPAForge’un *IPAForge Safe Storage*’ı kullanıp kullanamayacağını sorar. Bu, kayıtlı Apple ID’lerinizi koruyan kendi anahtar zinciri öğesidir (Chrome, VS Code ve Slack da kendilerininkini aynı şekilde saklar). **Her Zaman İzin Ver**’e tıklayın. Her IPAForge sürümü aynı IPAForge sertifikasıyla imzalanır, bu yüzden güncellemeler yeniden sormaz. **İzin Verme** derseniz IPAForge yine çalışır ama Apple ID’leri yalnızca kapanana kadar tutar ve **Hesaplar** bunu söyler.

**Windows.** SmartScreen bilgisayarınızı koruduğunu söyler: **Ek bilgi › Yine de çalıştır**’a tıklayın.

**Linux** imzaları denetlemez; AppImage’ı çalıştırılabilir yapın (aşağıda).

0.1.0-alpha.4’ten itibaren IPAForge kendini günceller: bkz. [Güncelleme ve kaldırma](#updating-and-uninstalling).

## Başlamadan önce

1. **Bir Apple ID.** Ücretsiz hesap işe yarar. İki faktörlü kimlik doğrulaması bir Apple aygıtında (iPhone, iPad veya Mac) kod gösterebilen bir hesap kullanın. Apple şu anda üçüncü taraf uygulamalar için yalnızca SMS ile doğrulamayı reddediyor.
2. **iOS 15 veya üzeri çalışan ve parola ayarlanmış iPhone’unuz veya iPad’iniz** ile veri taşıyan bir USB kablosu.
3. **Bilgisayarınızın aygıtla konuşabilmesi için gerekenler:**

| Sistem | Gerekenler |
|---|---|
| **Windows** | Microsoft Store’dan **Apple Devices** (veya apple.com’dan iTunes); Apple Mobile Device Service’i yükler |
| **macOS** | Ek bir şey gerekmez |
| **Linux** | `usbmuxd`, örn. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; bir aygıt takıldığında başlar |

**Wi-Fi:** bir aygıt kabloyla bir kez bağlandıktan sonra, IPAForge aynı ağdaki aygıta Wi-Fi üzerinden de yükleme yapabilir; usbmuxd çalışmıyor olsa bile. macOS’te istendiğinde **IPAForge**’un yerel ağınızdaki aygıtları bulmasına izin verin (Sistem Ayarları › Gizlilik ve Güvenlik › Yerel Ağ). Windows’ta istenirse IPAForge’a güvenlik duvarından izin verin.

## Yükleme

### Windows
1. `IPAForge-<version>-win-x64.exe` dosyasını çalıştırın ve yükleyiciyi izleyin (ilk seferde **Ek bilgi › Yine de çalıştır**).
2. IPAForge’u Başlat menüsünden açın.

### macOS
1. `IPAForge-<version>-mac-<arch>.dmg` dosyasını açın ve **IPAForge**’u **Uygulamalar**’a sürükleyin.
2. Uygulamalar’dan açın (ilk seferde yukarıda anlatıldığı gibi izin verin).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, ardından çalıştırın.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## İlk çalıştırma

**Yükle** ile başlayın: önce neyin düzeltilmesi gerektiğini, her seferinde tek bir şey olarak söyler (rehberli ilk kurulum sonraki bir sürümde gelecek):

1. **Aygıtınızı bağlayın** ve üzerinde **Güven**’e dokunun. Önce kilidini açın.
2. **Geliştirici Modu** (iOS 16 ve sonrası): IPAForge anahtarın **Ayarlar › Gizlilik ve Güvenlik** içinde görünmesini sağlar. Açın; aygıt yeniden başlar.
3. **Apple ID’nizle oturum açın** ve güvendiğiniz aygıtta gösterilen kodu girin.
4. Apple ID’nizin birden fazla ekibi varsa **ekibinizi seçin**.
5. **Neyin yükleneceğini seçin:** SideStore, LiveContainer + SideStore veya kendi `.ipa` dosyalarınız.

SideStore yüklendikten sonra:
- **Geliştirici profiline güvenin:** **Ayarlar › Genel › VPN ve Aygıt Yönetimi**.
- App Store’dan **LocalDevVPN’i yükleyin**; SideStore uygulamaları yenilemek için onu kullanır.
- SideStore’u açın ve oturum açın.

IPAForge, SideStore’un ihtiyaç duyduğu eşleştirme dosyasını ve sertifikayı otomatik olarak yerleştirir.

## Güncelleme ve kaldırma

- **Güncellemeler:** IPAForge her açıldığında yeni sürüm olup olmadığına bakar.
  - **macOS uygulaması, Windows `.exe` dosyası ve AppImage kendilerini günceller.** Yeni sürüm iner ve yüklenirken IPAForge ilerlemeyi gösterir, sonra kendiliğinden yeniden açılır ve **Yenilikler** neyin değiştiğini söyler. Çevrimdışıysa olduğu gibi açılır ve bir sonraki sefer yeniden bakar. İndirme başarısız olursa **Yeniden dene**, sürüm sayfasını açabilir veya şimdilik elinizdeki sürümü kullanabilirsiniz.
  - **`.msi`, `.deb` ve `.rpm` paketleri kendilerini güncelleyemez.** IPAForge yeni bir sürüm çıktığını söyler ve indirilecek dosyayı belirtir. Mevcut sürümün üzerine yükleyin: Apple ID’leriniz, uygulamalarınız ve ayarlarınız kalır.
  - **Her güncelleme yüklenmeden önce denetlenir.** Dosyası, IPAForge’un sürüm iş akışının o sürüm için oluşturduğu Sigstore imzasını taşımalıdır. Sürümden sonra değiştirilmiş veya onun yayımlamadığı bir dosya reddedilir.
  - Kenar çubuğunun altındaki **Yenilikler**, her sürümdeki değişiklikleri listeler. Sürüm notları İngilizcedir.
- **Şirket proxy’leri ve kendi sunucularınız:** IPAForge, kendi sertifikalarının yanı sıra sisteminizin güvendiği sertifikalara da güvenir. Şirketiniz HTTPS’i denetliyorsa veya kendi sertifika yetkilinizle bir anisette sunucusu çalıştırıyorsanız, sertifikasını sistemin deposuna ekleyin (macOS’te Anahtar Zinciri Erişimi, Windows’ta sertifika yöneticisi, Linux’ta `/usr/local/share/ca-certificates`).
- **Kaldırma:**
  - **Windows:** Ayarlar › Uygulamalar;
  - **macOS:** IPAForge’u Çöp Sepeti’ne sürükleyin;
  - **Linux:** AppImage’ı veya paketi kaldırın.
- **Kayıtlı hesaplarınız** sistem anahtar zincirinde tutulur. Silinmesini istiyorsanız kaldırmadan önce **Yönet → Hesaplar** bölümünden oturumlarını kapatın.

## Sorun mu var?

- [Aygıt](../../device.md) aygıt hatalarını, [Apple Hesabı](../../apple-account.md) ise oturum açma hatalarını açıklar. Her hata iletisi kodunu belirtir.
- Hâlâ çözemediniz mi? Hata koduyla [bir issue açın](https://github.com/IPAForge/ipaforge/issues/new/choose). Apple ID parolanızı, doğrulama kodlarını, eşleştirme dosyalarını, sertifikaları veya aygıtın UDID’sini **asla paylaşmayın**.
