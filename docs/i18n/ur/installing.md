[← README پر واپس](../../../README.md) · [شروع کریں →](../../getting-started.md)

# IPAForge انسٹال کرنا

> **IPAForge ابھی alpha مرحلے میں ہے۔** ابتدائی ٹیسٹ بلڈز **[Releases صفحے](https://github.com/IPAForge/ipaforge/releases)** پر پری ریلیز کے طور پر موجود ہیں۔ یہ کام کرتے ہیں، لیکن کچھ خامیوں کی توقع رکھیں، اور جو چیز خراب ہو اس کی [اطلاع](#problems) ضرور دیں۔

## ڈاؤن لوڈ

IPAForge **[Releases صفحے](https://github.com/IPAForge/ipaforge/releases)** سے حاصل کریں، اور صرف وہیں سے۔ ہر ریلیز اپنی فائلوں کے SHA-256 چیک سم `SHA256SUMS.txt` میں درج کرتی ہے۔

| آپ کا کمپیوٹر | فائل |
|---|---|
| **Apple silicon والا Mac** (M1 اور بعد کے) | `IPAForge-<version>-mac-arm64.dmg` |
| **Intel والا Mac** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64؛ Windows on Arm پر بھی چلتا ہے) | `IPAForge-<version>-win-x64.exe`، یا منظم انسٹالیشن کے لیے `.msi` |
| **Linux** (x64، arm64) | `IPAForge-<version>-linux-*.AppImage` ہر جگہ چلتی ہے؛ `.deb` اور `.rpm` آپ کے پیکیج مینیجر کے ساتھ مربوط ہوتے ہیں |

`.zip`، `.blockmap` اور `latest*.yml` فائلیں خودکار اپ ڈیٹس کے لیے ہیں؛ آپ کو ان کی ضرورت نہیں۔

### ڈاؤن لوڈ کی جانچ

ہر فائل کے ساتھ ایک دستخط `<file>.sigstore.json` موجود ہے، جو ریلیز ورک فلو نے اپنی GitHub شناخت سے بنایا ہے: یہ ثابت کرتا ہے کہ فائل اسی ریپوزٹری کے ورک فلو نے ریلیز ٹیگ سے بنائی ہے اور اس کے بعد تبدیل نہیں ہوئی۔ [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) کے ساتھ:

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

0.1.0-alpha.4 تک کی ریلیزز ریپوزٹری کے IPAForge تنظیم میں منتقل ہونے سے پہلے بنی تھیں: ان کے لیے شناخت `https://github.com/SirReaDy/ipaforge/` سے شروع ہوتی ہے۔

macOS ایپ خود IPAForge کے اپنے سرٹیفکیٹ سے سائن کی گئی ہے۔ انسٹال کی ہوئی ایپ کی جانچ کے لیے:

```sh
codesign -d -r- /Applications/IPAForge.app
```

اسے بالکل یہی پرنٹ کرنا چاہیے:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(سرٹیفکیٹ کا SHA-256 فنگر پرنٹ `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD` ہے۔)

ان میں سے کوئی بھی جانچ Apple کی notarisation کا متبادل نہیں، اس لیے پہلی بار کھولنے سے پہلے آپ کا سسٹم پھر بھی پوچھے گا (نیچے دیکھیں)۔

### IPAForge کو پہلی بار کھولنا

IPAForge ابھی Apple سے notarise نہیں ہوا اور نہ ہی Windows سرٹیفکیٹ سے سائن ہوا ہے، اس لیے نئی ڈاؤن لوڈ کھولنے سے پہلے آپ کا سسٹم ایک بار پوچھتا ہے۔

**macOS**

1. DMG کھولیں اور **IPAForge** کو **Applications** میں گھسیٹیں۔
2. IPAForge کھولیں۔ macOS کہتا ہے *"IPAForge" Not Opened* کیونکہ Apple اسے جانچ نہیں سکتا۔ **Done** پر کلک کریں (*Move to Bin* پر نہیں)۔
3. **System Settings › Privacy & Security** کھولیں اور **Security** تک نیچے سکرول کریں۔ *"IPAForge" was blocked to protect your Mac* کے ساتھ **Open Anyway** پر کلک کریں، پھر پاس ورڈ یا Touch ID سے تصدیق کریں۔
4. IPAForge کھل جاتا ہے، اور اس کے بعد معمول کے مطابق کھلتا ہے۔ ہر نیا ورژن جو آپ ڈاؤن لوڈ کریں گے وہ ایک بار پھر پوچھے گا۔

Terminal سے، `xattr -dr com.apple.quarantine /Applications/IPAForge.app` مراحل 2 اور 3 کو چھوڑ دیتا ہے۔

**کی چین۔** پہلی بار سائن اِن کرنے پر macOS پوچھتا ہے کہ کیا IPAForge *IPAForge Safe Storage* استعمال کر سکتا ہے، جو اس کا اپنا کی چین آئٹم ہے اور آپ کی محفوظ شدہ Apple IDs کی حفاظت کرتا ہے (Chrome، VS Code اور Slack بھی اپنے آئٹم اسی طرح رکھتے ہیں)۔ **Always Allow** پر کلک کریں۔ IPAForge کی ہر ریلیز اسی IPAForge سرٹیفکیٹ سے سائن ہوتی ہے، اس لیے اپ ڈیٹس دوبارہ نہیں پوچھتیں۔ **Deny** کرنے پر IPAForge پھر بھی کام کرتا ہے لیکن Apple IDs صرف بند ہونے تک رکھتا ہے، اور **اکاؤنٹس** میں یہ بتا دیا جاتا ہے۔

**Windows۔** SmartScreen کہتا ہے کہ اس نے آپ کے PC کو محفوظ رکھا: **More info › Run anyway** پر کلک کریں۔

**Linux** دستخط کی جانچ نہیں کرتا؛ AppImage کو قابل عمل بنائیں (نیچے دیکھیں)۔

0.1.0-alpha.4 سے IPAForge خود کو اپ ڈیٹ کرتا ہے: دیکھیں [اپ ڈیٹ اور ان انسٹال](#updating-and-uninstalling)۔

## شروع کرنے سے پہلے

1. **ایک Apple ID۔** مفت اکاؤنٹ بھی چلتا ہے۔ ایسا اکاؤنٹ استعمال کریں جس کی 2FA کسی Apple ڈیوائس (iPhone، iPad یا Mac) پر کوڈ دکھا سکے۔ Apple فی الحال تھرڈ پارٹی ایپس کے لیے صرف SMS تصدیق قبول نہیں کرتا۔
2. **آپ کا iPhone یا iPad، iOS 15 یا بعد کے ورژن پر، پاس کوڈ سیٹ کے ساتھ**، اور ڈیٹا منتقل کرنے والی USB کیبل۔
3. **ڈیوائس سے بات کرنے کے لیے آپ کے کمپیوٹر کو کیا چاہیے:**

| سسٹم | آپ کو کیا چاہیے |
|---|---|
| **Windows** | Microsoft Store سے **Apple Devices** (یا apple.com سے iTunes)، جو Apple Mobile Device Service انسٹال کرتا ہے |
| **macOS** | کچھ اضافی نہیں |
| **Linux** | `usbmuxd`، مثلاً `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`؛ ڈیوائس لگانے پر یہ شروع ہو جاتا ہے |

**Wi-Fi:** ایک بار ڈیوائس کیبل سے جڑ جائے تو IPAForge اسی نیٹ ورک پر Wi-Fi کے ذریعے بھی اس پر انسٹال کر سکتا ہے، usbmuxd کے بغیر بھی۔ macOS پر، پوچھے جانے پر **IPAForge** کو لوکل نیٹ ورک پر ڈیوائسز تلاش کرنے کی اجازت دیں (System Settings › Privacy & Security › Local Network)۔ Windows پر، پوچھے جانے پر IPAForge کو فائر وال سے گزرنے کی اجازت دیں۔

## انسٹال

### Windows
1. `IPAForge-<version>-win-x64.exe` چلائیں اور انسٹالر کی ہدایات پر عمل کریں (پہلی بار **More info › Run anyway**)۔
2. Start مینو سے IPAForge شروع کریں۔

### macOS
1. `IPAForge-<version>-mac-<arch>.dmg` کھولیں اور **IPAForge** کو **Applications** میں گھسیٹیں۔
2. اسے Applications سے شروع کریں (پہلی بار، اوپر بیان کردہ طریقے سے اجازت دیں)۔

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`، پھر اسے چلائیں۔
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## پہلی بار چلانا

**انسٹال** سے شروع کریں: یہ بتاتا ہے کہ پہلے کیا ٹھیک کرنا ہے، ایک وقت میں ایک چیز (رہنمائی والا پہلی بار کا سیٹ اپ بعد کی ریلیز میں آئے گا):

1. **اپنی ڈیوائس جوڑیں** اور اس پر **Trust** ٹیپ کریں۔ پہلے اسے ان لاک کریں۔
2. **Developer Mode** (iOS 16 اور بعد کے): IPAForge سوئچ کو **Settings › Privacy & Security** میں ظاہر کرواتا ہے۔ اسے آن کریں، اور ڈیوائس ری اسٹارٹ ہو جائے گی۔
3. **اپنی Apple ID سے سائن اِن کریں** اور اپنی قابل اعتماد ڈیوائس پر دکھایا گیا کوڈ درج کریں۔
4. اگر آپ کی Apple ID کی ایک سے زیادہ ٹیمیں ہیں تو **اپنی ٹیم منتخب کریں**۔
5. **منتخب کریں کہ کیا انسٹال کرنا ہے:** SideStore، LiveContainer + SideStore، یا آپ کی اپنی `.ipa` فائلیں۔

SideStore انسٹال کرنے کے بعد:
- **ڈیولپر پروفائل پر اعتماد کریں:** **Settings › General › VPN & Device Management**۔
- App Store سے **LocalDevVPN انسٹال کریں**؛ SideStore ایپس ریفریش کرنے کے لیے اسے استعمال کرتا ہے۔
- SideStore کھولیں اور سائن اِن کریں۔

IPAForge پیئرنگ فائل اور سرٹیفکیٹ جو SideStore کو چاہییں خود بخود رکھ دیتا ہے۔

## اپ ڈیٹ اور ان انسٹال

- **اپ ڈیٹس:** IPAForge ہر بار کھلنے پر نیا ورژن چیک کرتا ہے۔
  - **macOS ایپ، Windows `.exe` اور AppImage خود کو اپ ڈیٹ کرتے ہیں۔** جب نیا ورژن ڈاؤن لوڈ اور انسٹال ہو رہا ہوتا ہے تو IPAForge پیش رفت دکھاتا ہے، پھر خود دوبارہ کھلتا ہے، اور **نیا کیا ہے** بتاتا ہے کہ کیا بدلا۔ اگر آف لائن ہو تو یہ جیسا ہے ویسا کھلتا ہے اور اگلی بار پھر چیک کرتا ہے۔ اگر ڈاؤن لوڈ ناکام ہو تو آپ **دوبارہ کوشش کریں** دبا سکتے ہیں، ریلیز صفحہ کھول سکتے ہیں، یا فی الحال موجودہ ورژن استعمال کر سکتے ہیں۔
  - **`.msi`، `.deb` اور `.rpm` پیکیجز خود کو اپ ڈیٹ نہیں کر سکتے۔** IPAForge بتاتا ہے کہ نیا ورژن آ گیا ہے اور ڈاؤن لوڈ کرنے والی فائل کا نام بتاتا ہے۔ اسے موجودہ کے اوپر انسٹال کریں: آپ کی Apple IDs، ایپس اور سیٹنگز برقرار رہتی ہیں۔
  - **ہر اپ ڈیٹ انسٹال ہونے سے پہلے جانچی جاتی ہے۔** اس کی فائل پر وہ Sigstore دستخط ہونا ضروری ہے جو IPAForge کے ریلیز ورک فلو نے اس ورژن کے لیے بنایا ہو۔ ریلیز کے بعد تبدیل کی گئی یا اس کی شائع کردہ نہ ہونے والی فائل مسترد کر دی جاتی ہے۔
  - سائیڈ بار کے نیچے **نیا کیا ہے** ہر ورژن کی تبدیلیاں درج کرتا ہے۔ ریلیز نوٹس انگریزی میں ہیں۔
- **کمپنی پراکسی اور آپ کے اپنے سرور:** IPAForge اپنے سرٹیفکیٹس کے ساتھ ساتھ وہ سرٹیفکیٹس بھی قابل اعتماد مانتا ہے جن پر آپ کا سسٹم اعتماد کرتا ہے۔ اگر آپ کی کمپنی HTTPS کا معائنہ کرتی ہے، یا آپ اپنی سرٹیفکیٹ اتھارٹی والا anisette سرور چلاتے ہیں، تو اس کا سرٹیفکیٹ سسٹم کے اسٹور میں شامل کریں (macOS پر Keychain Access، Windows پر سرٹیفکیٹ مینیجر، Linux پر `/usr/local/share/ca-certificates`)۔
- **ان انسٹال:**
  - **Windows:** Settings › Apps؛
  - **macOS:** IPAForge کو ٹریش میں گھسیٹیں؛
  - **Linux:** AppImage یا پیکیج ہٹائیں۔
- **آپ کے محفوظ شدہ اکاؤنٹس** سسٹم کی کی چین میں رکھے جاتے ہیں۔ اگر انہیں ہٹانا چاہتے ہیں تو ان انسٹال کرنے سے پہلے **انتظام ← اکاؤنٹس** میں انہیں سائن آؤٹ کریں۔

## کوئی مسئلہ؟

- [ڈیوائس](../../device.md) ڈیوائس کی خرابیاں سمجھاتا ہے، اور [Apple اکاؤنٹ](../../apple-account.md) سائن اِن کی خرابیاں۔ ہر ایرر میسج اپنا کوڈ بتاتا ہے۔
- پھر بھی مسئلہ حل نہیں ہوا؟ ایرر کوڈ کے ساتھ [issue کھولیں](https://github.com/IPAForge/ipaforge/issues/new/choose)۔ اپنا Apple ID پاس ورڈ، تصدیقی کوڈ، پیئرنگ فائلیں، سرٹیفکیٹس یا ڈیوائس UDID **کبھی پوسٹ نہ کریں**۔
