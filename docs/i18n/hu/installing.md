[← Vissza a README-hez](../../../README.md) · [Első lépések →](../../getting-started.md)

# Az IPAForge telepítése

> **Az IPAForge alfa állapotban van.** Az első tesztverziók a **[Releases oldalon](https://github.com/IPAForge/ipaforge/releases)** találhatók előzetes kiadásként. Működnek, de számíts néhány döccenőre, és kérjük, [jelezd](#problems), ha valami elromlik.

## Letöltés

Az IPAForge-ot a **[Releases oldalról](https://github.com/IPAForge/ipaforge/releases)** töltsd le, és csak onnan. Minden kiadás a fájljai SHA-256 ellenőrzőösszegeit a `SHA256SUMS.txt` fájlban sorolja fel.

| A számítógéped | Fájl |
|---|---|
| **Apple silicon Mac** (M1 és újabb) | `IPAForge-<version>-mac-arm64.dmg` |
| **Intel Mac** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; Windows on Arm rendszeren is fut) | `IPAForge-<version>-win-x64.exe`, vagy `.msi` felügyelt telepítésekhez |
| **Linux** (x64, arm64) | az `IPAForge-<version>-linux-*.AppImage` bárhol fut; a `.deb` és az `.rpm` a csomagkezelődbe illeszkedik |

A `.zip`, `.blockmap` és `latest*.yml` fájlok az automatikus frissítésekhez kellenek; neked nem szükségesek.

### A letöltés ellenőrzése

Minden fájl mellett van egy aláírás, `<file>.sigstore.json`, amelyet a kiadási munkafolyamat készített a GitHub-identitásával: ez igazolja, hogy a fájlt ennek a tárolónak a munkafolyamata építette a kiadási címkéből, és azóta nem változott. A [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) segítségével:

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

A 0.1.0-alpha.4 verzióig a kiadások még azelőtt készültek, hogy a tároló az IPAForge szervezethez költözött: ezeknél az identitás `https://github.com/SirReaDy/ipaforge/` címmel kezdődik.

Maga a macOS-alkalmazás az IPAForge saját tanúsítványával van aláírva. A telepített alkalmazás ellenőrzéséhez:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Pontosan ezt kell kiírnia:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(A tanúsítvány SHA-256 ujjlenyomata: `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Egyik ellenőrzés sem helyettesíti az Apple hitelesítését (notarisation), ezért a rendszer az első megnyitás előtt még rákérdez (lásd alább).

### Az IPAForge első megnyitása

Az IPAForge-ot az Apple még nem hitelesítette, és Windows-tanúsítvánnyal sincs aláírva, ezért a rendszer egyszer rákérdez, mielőtt megnyitna egy új letöltést.

**macOS**

1. Nyisd meg a DMG-t, és húzd az **IPAForge**-ot az **Alkalmazások** mappába.
2. Nyisd meg az IPAForge-ot. A macOS azt írja: *Az „IPAForge” nem lett megnyitva*, mert az Apple nem tudja ellenőrizni. Kattints a **Kész** gombra (ne az *Áthelyezés a Kukába* gombra).
3. Nyisd meg a **Rendszerbeállítások › Adatvédelem és biztonság** részt, és görgess le a **Biztonság** szakaszhoz. Az *„IPAForge” blokkolva lett a Mac védelme érdekében* üzenet mellett kattints a **Megnyitás mindenképp** gombra, majd erősítsd meg jelszóval vagy Touch ID-val.
4. Az IPAForge megnyílik, és ezután már a megszokott módon indul. Minden újonnan letöltött verziónál újra rákérdez egyszer.

Terminálból az `xattr -dr com.apple.quarantine /Applications/IPAForge.app` parancs kihagyja a 2. és 3. lépést.

**A kulcskarika.** Amikor először jelentkezel be, a macOS megkérdezi, használhatja-e az IPAForge az *IPAForge Safe Storage* elemet, a saját kulcskarika-elemét, amely a mentett Apple ID-kat védi (a Chrome, a VS Code és a Slack is így tárolja a sajátját). Kattints a **Mindig engedélyez** gombra. Minden IPAForge-kiadás ugyanazzal az IPAForge-tanúsítvánnyal van aláírva, így a frissítések nem kérdeznek újra. A **Tiltás** esetén az IPAForge továbbra is működik, de az Apple ID-kat csak a kilépésig tartja meg, és a **Fiókok** ezt jelzi is.

**Windows.** A SmartScreen azt írja, hogy megvédte a számítógépedet: kattints a **További információ › Futtatás mindenképpen** lehetőségre.

**Linux** nem ellenőrzi az aláírásokat; tedd futtathatóvá az AppImage-et (lásd alább).

A 0.1.0-alpha.4 verziótól kezdve az IPAForge magától frissül: lásd [Frissítés és eltávolítás](#updating-and-uninstalling).

## Mielőtt hozzákezdesz

1. **Egy Apple ID.** Az ingyenes fiók is megfelel. Olyan fiókot használj, amelynek a kétlépcsős azonosítása kódot tud mutatni egy Apple-eszközön (iPhone, iPad vagy Mac). Az Apple jelenleg elutasítja a csak SMS-es ellenőrzést a harmadik felek alkalmazásainál.
2. **Az iPhone-od vagy iPad-ed iOS 15 vagy újabb rendszerrel, beállított jelkóddal**, valamint egy adatátvitelre alkalmas USB-kábel.
3. **Mire van szüksége a számítógépnek az eszközzel való kommunikációhoz:**

| Rendszer | Amire szükséged van |
|---|---|
| **Windows** | **Apple Devices** a Microsoft Store-ból (vagy iTunes az apple.com-ról), amely telepíti az Apple Mobile Device Service-t |
| **macOS** | Semmi extra |
| **Linux** | `usbmuxd`, pl. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; az eszköz csatlakoztatásakor elindul |

**Wi-Fi:** miután egy eszközt egyszer kábellel csatlakoztattál, az IPAForge Wi-Fin keresztül is tud telepíteni rá, ha ugyanazon a hálózaton van, usbmuxd futása nélkül is. macOS-en engedélyezd, hogy az **IPAForge** megtalálja az eszközöket a helyi hálózaton, ha rákérdez (Rendszerbeállítások › Adatvédelem és biztonság › Helyi hálózat). Windowson engedélyezd az IPAForge-ot a tűzfalon, ha rákérdez.

## Telepítés

### Windows
1. Futtasd az `IPAForge-<version>-win-x64.exe` fájlt, és kövesd a telepítőt (először **További információ › Futtatás mindenképpen**).
2. Indítsd el az IPAForge-ot a Start menüből.

### macOS
1. Nyisd meg az `IPAForge-<version>-mac-<arch>.dmg` fájlt, és húzd az **IPAForge**-ot az **Alkalmazások** mappába.
2. Indítsd el az Alkalmazások mappából (először engedélyezd a fent leírtak szerint).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, majd futtasd.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Első indítás

Kezdd a **Telepítés** oldalon: megmondja, mit kell először rendbe tenni, egyszerre egy dolgot (a vezetett első beállítás egy későbbi kiadásban érkezik):

1. **Csatlakoztasd az eszközt**, és koppints rajta a **Megbízom** gombra. Előbb oldd fel a zárolását.
2. **Fejlesztői mód** (iOS 16 és újabb): az IPAForge előhívja a kapcsolót a **Beállítások › Adatvédelem és biztonság** alatt. Kapcsold be, és az eszköz újraindul.
3. **Jelentkezz be az Apple ID-ddal**, és add meg a megbízható eszközödön megjelenő kódot.
4. **Válaszd ki a csapatodat**, ha az Apple ID-dhoz több tartozik.
5. **Válaszd ki, mit telepítesz:** SideStore, LiveContainer + SideStore, vagy a saját `.ipa` fájljaid.

A SideStore telepítése után:
- **Bízz meg a fejlesztői profilban:** **Beállítások › Általános › VPN és eszközkezelés**.
- **Telepítsd a LocalDevVPN-t** az App Store-ból; a SideStore ezzel frissíti az alkalmazásokat.
- Nyisd meg a SideStore-t, és jelentkezz be.

Az IPAForge automatikusan elhelyezi a SideStore-hoz szükséges párosítási fájlt és tanúsítványt.

## Frissítés és eltávolítás

- **Frissítések:** az IPAForge minden megnyitáskor ellenőrzi, van-e új verzió.
  - **A macOS-alkalmazás, a Windows `.exe` és az AppImage magától frissül.** Amíg az új verzió letöltődik és települ, az IPAForge mutatja az előrehaladást, majd magától újra megnyílik, az **Újdonságok** pedig megmondja, mi változott. Ha nincs hálózat, úgy nyílik meg, ahogy van, és legközelebb ellenőriz újra. Ha a letöltés meghiúsul, **Próbáld újra**, nyisd meg a kiadási oldalt, vagy használd egyelőre a meglévő verziót.
  - **Az `.msi`, `.deb` és `.rpm` csomagok nem tudják magukat frissíteni.** Az IPAForge jelzi, hogy új verzió jelent meg, és megnevezi a letöltendő fájlt. Telepítsd a meglévő fölé: az Apple ID-k, az alkalmazások és a beállítások megmaradnak.
  - **Minden frissítést ellenőriz telepítés előtt.** A fájlnak tartalmaznia kell azt a Sigstore-aláírást, amelyet az IPAForge kiadási munkafolyamata készített az adott verzióhoz. A kiadás után módosított, vagy nem általa közzétett fájlt visszautasítja.
  - Az oldalsáv alján található **Újdonságok** felsorolja minden verzió változásait. A kiadási jegyzetek angolul vannak.
- **Céges proxyk és saját szerverek:** az IPAForge megbízik a rendszered által megbízhatónak tartott tanúsítványokban, a sajátjai mellett. Ha a cég vizsgálja a HTTPS-forgalmat, vagy saját tanúsítványkiadójú anisette szervert futtatsz, add hozzá a tanúsítványát a rendszer tárolójához (macOS-en Kulcskarika-hozzáférés, Windowson a tanúsítványkezelő, Linuxon `/usr/local/share/ca-certificates`).
- **Eltávolítás:**
  - **Windows:** Beállítások › Alkalmazások;
  - **macOS:** húzd az IPAForge-ot a Kukába;
  - **Linux:** töröld az AppImage-et vagy a csomagot.
- **A mentett fiókjaid** a rendszer kulcskarikájában vannak. Ha el akarod tüntetni őket, eltávolítás előtt jelentkeztesd ki őket a **Kezelés → Fiókok** alatt.

## Gond van?

- Az [Eszköz](../../device.md) az eszközhibákat, az [Apple-fiók](../../apple-account.md) a bejelentkezési hibákat magyarázza. Minden hibaüzenet megnevezi a kódját.
- Még mindig elakadtál? [Nyiss egy issue-t](https://github.com/IPAForge/ipaforge/issues/new/choose) a hibakóddal. **Soha ne tedd közzé** az Apple ID jelszavadat, az ellenőrző kódokat, a párosítási fájlokat, a tanúsítványokat vagy az eszköz UDID-jét.
