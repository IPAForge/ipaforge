[← Wróć do README](../../../README.md) · [Pierwsze kroki →](../../getting-started.md)

# Instalacja IPAForge

> **IPAForge jest w fazie alfa.** Pierwsze wersje testowe są na **[stronie Releases](https://github.com/IPAForge/ipaforge/releases)** jako wydania wstępne. Działają, ale spodziewaj się niedociągnięć i [zgłaszaj](#problems), co się psuje.

## Pobieranie

Pobieraj IPAForge ze **[strony Releases](https://github.com/IPAForge/ipaforge/releases)** i tylko stamtąd. Każde wydanie podaje sumy kontrolne SHA-256 swoich plików w `SHA256SUMS.txt`.

| Twój komputer | Plik |
|---|---|
| **Mac z Apple silicon** (M1 i nowsze) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac z procesorem Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; działa też na Windows on Arm) | `IPAForge-<version>-win-x64.exe` lub `.msi` do instalacji zarządzanych |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` działa wszędzie; `.deb` i `.rpm` integrują się z menedżerem pakietów |

Pliki `.zip`, `.blockmap` i `latest*.yml` służą do automatycznych aktualizacji; nie są ci potrzebne.

### Sprawdzanie pobranego pliku

Obok każdego pliku leży podpis, `<file>.sigstore.json`, utworzony przez workflow wydania z jego tożsamością GitHub: dowodzi, że plik zbudował workflow tego repozytorium z tagu wydania i że od tamtej pory się nie zmienił. Za pomocą [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Wydania do 0.1.0-alpha.4 powstały, zanim repozytorium przeniesiono do organizacji IPAForge: w ich przypadku tożsamość zaczyna się od `https://github.com/SirReaDy/ipaforge/`.

Sama aplikacja na macOS jest podpisana własnym certyfikatem IPAForge. Aby sprawdzić zainstalowaną aplikację:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Musi wypisać dokładnie:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Odcisk SHA-256 certyfikatu to `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Żadne z tych sprawdzeń nie zastępuje notaryzacji Apple, więc system nadal zapyta przed pierwszym otwarciem (poniżej).

### Pierwsze otwarcie IPAForge

IPAForge nie jest jeszcze notaryzowany przez Apple ani podpisany certyfikatem Windows, więc system zapyta jednorazowo, zanim otworzy nowo pobrany plik.

**macOS**

1. Otwórz DMG i przeciągnij **IPAForge** do **Applications**.
2. Otwórz IPAForge. macOS wyświetli komunikat *"IPAForge" Not Opened*, bo Apple nie może go sprawdzić. Kliknij **Done** (nie *Move to Bin*).
3. Otwórz **System Settings › Privacy & Security** i przewiń do sekcji **Security**. Obok *"IPAForge" was blocked to protect your Mac* kliknij **Open Anyway**, a następnie potwierdź hasłem lub Touch ID.
4. IPAForge się otworzy i od tej pory będzie się otwierać normalnie. Każda nowa pobrana wersja zapyta jeszcze raz.

W Terminalu polecenie `xattr -dr com.apple.quarantine /Applications/IPAForge.app` pomija kroki 2 i 3.

**Pęk kluczy.** Przy pierwszym logowaniu macOS zapyta, czy IPAForge może używać *IPAForge Safe Storage*, czyli własnego elementu pęku kluczy, który chroni zapisane Apple ID (Chrome, VS Code i Slack przechowują swoje tak samo). Kliknij **Always Allow**. Każde wydanie IPAForge jest podpisane tym samym certyfikatem IPAForge, więc aktualizacje nie pytają ponownie. Po wybraniu **Deny** IPAForge nadal działa, ale zapamiętuje Apple ID tylko do zamknięcia, i informuje o tym w **Konta**.

**Windows.** SmartScreen informuje, że ochronił twój komputer: kliknij **More info › Run anyway**.

**Linux** nie sprawdza podpisów; nadaj AppImage prawo wykonywania (poniżej).

Od 0.1.0-alpha.4 IPAForge aktualizuje się sam: zobacz [Aktualizacja i odinstalowanie](#updating-and-uninstalling).

## Zanim zaczniesz

1. **Apple ID.** Wystarczy darmowe konto. Użyj konta, którego 2FA może pokazać kod na urządzeniu Apple (iPhone, iPad lub Mac). Apple obecnie odrzuca weryfikację wyłącznie przez SMS w aplikacjach innych firm.
2. **iPhone lub iPad z iOS 15 lub nowszym i ustawionym kodem dostępu** oraz kabel USB, który przesyła dane.
3. **Czego komputer potrzebuje do komunikacji z urządzeniem:**

| System | Czego potrzebujesz |
|---|---|
| **Windows** | **Apple Devices** z Microsoft Store (lub iTunes z apple.com), co instaluje Apple Mobile Device Service |
| **macOS** | Nic dodatkowego |
| **Linux** | `usbmuxd`, np. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; uruchamia się po podłączeniu urządzenia |

**Wi-Fi:** gdy urządzenie zostało choć raz połączone kablem, IPAForge może instalować na nim przez Wi-Fi w tej samej sieci, także bez uruchomionego usbmuxd. Na macOS zezwól **IPAForge** na wyszukiwanie urządzeń w sieci lokalnej, gdy pojawi się pytanie (System Settings › Privacy & Security › Local Network). W Windows zezwól IPAForge na dostęp przez zaporę, jeśli zostaniesz o to zapytany.

## Instalacja

### Windows
1. Uruchom `IPAForge-<version>-win-x64.exe` i postępuj zgodnie z instalatorem (za pierwszym razem **More info › Run anyway**).
2. Uruchom IPAForge z menu Start.

### macOS
1. Otwórz `IPAForge-<version>-mac-<arch>.dmg` i przeciągnij **IPAForge** do **Applications**.
2. Uruchom aplikację z Applications (za pierwszym razem zezwól na to w sposób opisany wyżej).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, a potem uruchom plik.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Pierwsze uruchomienie

Zacznij od **Instaluj**: ta strona mówi, co trzeba naprawić najpierw, jedna rzecz naraz (prowadzona konfiguracja pierwszego uruchomienia pojawi się w późniejszym wydaniu):

1. **Podłącz urządzenie** i stuknij na nim **Trust**. Najpierw odblokuj je.
2. **Developer Mode** (iOS 16 i nowszy): IPAForge sprawia, że przełącznik pojawia się w **Settings › Privacy & Security**. Włącz go, a urządzenie uruchomi się ponownie.
3. **Zaloguj się swoim Apple ID** i wpisz kod wyświetlony na zaufanym urządzeniu.
4. **Wybierz swój zespół**, jeśli Apple ID ma ich więcej niż jeden.
5. **Wybierz, co zainstalować:** SideStore, LiveContainer + SideStore albo własne pliki `.ipa`.

Po zainstalowaniu SideStore:
- **Zaufaj profilowi programisty:** **Settings › General › VPN & Device Management**.
- **Zainstaluj LocalDevVPN** z App Store; SideStore używa go do odświeżania aplikacji.
- Otwórz SideStore i zaloguj się.

IPAForge automatycznie umieszcza plik parowania (pairing) i certyfikat, których potrzebuje SideStore.

## Aktualizacja i odinstalowanie

- **Aktualizacje:** IPAForge sprawdza nową wersję przy każdym uruchomieniu.
  - **Aplikacja na macOS, plik `.exe` dla Windows i AppImage aktualizują się same.** Gdy nowa wersja jest pobierana i instalowana, IPAForge pokazuje postęp, a potem sam uruchamia się ponownie, i **Co nowego** informuje o zmianach. Jeśli jest offline, otwiera się bez zmian i sprawdza ponownie następnym razem. Jeśli pobieranie się nie powiedzie, możesz **Spróbować ponownie**, otworzyć stronę wydania lub na razie używać posiadanej wersji.
  - **Pakiety `.msi`, `.deb` i `.rpm` nie potrafią się aktualizować same.** IPAForge informuje, że jest nowa wersja, i podaje nazwę pliku do pobrania. Zainstaluj go na istniejącej wersji: Apple ID, aplikacje i ustawienia zostają.
  - **Każda aktualizacja jest sprawdzana przed instalacją.** Jej plik musi mieć podpis Sigstore utworzony dla tej wersji przez workflow wydań IPAForge. Plik zmieniony po wydaniu lub nieopublikowany przez ten workflow jest odrzucany.
  - **Co nowego** na dole paska bocznego wyświetla zmiany w każdej wersji. Informacje o wydaniach są po angielsku.
- **Firmowe proxy i własne serwery:** IPAForge ufa certyfikatom, którym ufa twój system, oraz własnym. Jeśli firma inspekcjonuje HTTPS lub używasz serwera anisette z własnym urzędem certyfikacji, dodaj jego certyfikat do magazynu systemu (Dostęp do pęku kluczy na macOS, menedżer certyfikatów w Windows, `/usr/local/share/ca-certificates` w Linuksie).
- **Odinstalowanie:**
  - **Windows:** Settings › Apps;
  - **macOS:** przeciągnij IPAForge do kosza;
  - **Linux:** usuń AppImage lub pakiet.
- **Zapisane konta** są przechowywane w pęku kluczy systemu. Jeśli chcesz je usunąć, wyloguj je w **Zarządzaj → Konta** przed odinstalowaniem.

## Problemy?

- [Urządzenie](../../device.md) wyjaśnia błędy urządzenia, a [Konto Apple](../../apple-account.md) wyjaśnia błędy logowania. Każdy komunikat o błędzie podaje swój kod.
- Nadal nie działa? [Otwórz zgłoszenie](https://github.com/IPAForge/ipaforge/issues/new/choose) z kodem błędu. **Nigdy nie publikuj** hasła Apple ID, kodów weryfikacyjnych, plików parowania, certyfikatów ani UDID urządzenia.
