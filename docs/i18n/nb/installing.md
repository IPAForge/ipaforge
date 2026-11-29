[← Tilbake til README](../../../README.md) · [Komme i gang →](../../getting-started.md)

# Installere IPAForge

> **IPAForge er i alfa.** De første testbyggene ligger på **[Releases-siden](https://github.com/IPAForge/ipaforge/releases)** som forhåndsutgivelser. De fungerer, men regn med noen skarpe kanter, og [meld fra](#problems) om det som går i stykker.

## Last ned

Hent IPAForge fra **[Releases-siden](https://github.com/IPAForge/ipaforge/releases)**, og bare derfra. Hver utgivelse oppgir SHA-256-sjekksummene for filene sine i `SHA256SUMS.txt`.

| Datamaskinen din | Fil |
|---|---|
| **Mac med Apple silicon** (M1 og nyere) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac med Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; kjører også på Windows on Arm) | `IPAForge-<version>-win-x64.exe`, eller `.msi` for administrerte installasjoner |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` kjører overalt; `.deb` og `.rpm` integreres med pakkebehandleren din |

Filene `.zip`, `.blockmap` og `latest*.yml` brukes til automatiske oppdateringer; du trenger dem ikke.

### Kontrollere en nedlasting

Hver fil har en signatur ved siden av seg, `<file>.sigstore.json`, laget av utgivelsesarbeidsflyten med GitHub-identiteten sin: den beviser at filen er bygget av dette depotets arbeidsflyt fra utgivelsestaggen, og at den ikke er endret siden. Med [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Utgivelser til og med 0.1.0-alpha.4 ble laget før depotet flyttet til IPAForge-organisasjonen: for dem begynner identiteten med `https://github.com/SirReaDy/ipaforge/`.

Selve macOS-appen er signert med IPAForges eget sertifikat. Slik kontrollerer du appen du installerte:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Den må skrive ut nøyaktig:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Sertifikatets SHA-256-fingeravtrykk er `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Ingen av kontrollene erstatter Apples notarisering, så systemet ditt spør fortsatt før første åpning (nedenfor).

### Åpne IPAForge første gang

IPAForge er ikke notarisert av Apple eller signert med et Windows-sertifikat ennå, så systemet spør én gang før det åpner en ny nedlasting.

**macOS**

1. Åpne DMG-filen og dra **IPAForge** til **Applications**.
2. Åpne IPAForge. macOS sier *"IPAForge" Not Opened* fordi Apple ikke kan kontrollere den. Klikk **Done** (ikke *Move to Bin*).
3. Åpne **System Settings › Privacy & Security** og rull ned til **Security**. Ved siden av *"IPAForge" was blocked to protect your Mac* klikker du **Open Anyway**, og bekrefter med passordet ditt eller Touch ID.
4. IPAForge åpnes, og fra da av åpnes den som vanlig. Hver nye versjon du laster ned spør én gang til.

Fra Terminal hopper `xattr -dr com.apple.quarantine /Applications/IPAForge.app` over trinn 2 og 3.

**Nøkkelringen.** Første gang du logger inn, spør macOS om IPAForge får bruke *IPAForge Safe Storage*, nøkkelringelementet appen har selv for å beskytte de lagrede Apple ID-ene dine (Chrome, VS Code og Slack gjør det på samme måte). Klikk **Always Allow**. Alle IPAForge-utgivelser er signert med det samme IPAForge-sertifikatet, så oppdateringer spør ikke igjen. Med **Deny** fungerer IPAForge fortsatt, men husker Apple ID-ene bare til appen avsluttes, og **Kontoer** sier fra om det.

**Windows.** SmartScreen sier at det har beskyttet PC-en din: klikk **More info › Run anyway**.

**Linux** kontrollerer ikke signaturer; gjør AppImage kjørbar (nedenfor).

Fra og med 0.1.0-alpha.4 oppdaterer IPAForge seg selv: se [Oppdatere og avinstallere](#updating-and-uninstalling).

## Før du begynner

1. **En Apple ID.** En gratis konto fungerer. Bruk en konto der 2FA kan vise en kode på en Apple-enhet (iPhone, iPad eller Mac). Apple avviser for tiden verifisering kun via SMS for tredjepartsapper.
2. **iPhonen eller iPaden din, med iOS 15 eller nyere og en passordkode satt**, og en USB-kabel som overfører data.
3. **Det datamaskinen trenger for å snakke med enheten:**

| System | Hva du trenger |
|---|---|
| **Windows** | **Apple Devices** fra Microsoft Store (eller iTunes fra apple.com), som installerer Apple Mobile Device Service |
| **macOS** | Ingenting ekstra |
| **Linux** | `usbmuxd`, f.eks. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; den starter når en enhet kobles til |

**Wi-Fi:** når en enhet har vært koblet til med kabel, kan IPAForge installere til den over Wi-Fi på samme nettverk, også uten at usbmuxd kjører. På macOS lar du **IPAForge** finne enheter på det lokale nettverket når du blir spurt (System Settings › Privacy & Security › Local Network). På Windows lar du IPAForge slippe gjennom brannmuren hvis du blir spurt.

## Installer

### Windows
1. Kjør `IPAForge-<version>-win-x64.exe` og følg installasjonsprogrammet (første gang: **More info › Run anyway**).
2. Start IPAForge fra Start-menyen.

### macOS
1. Åpne `IPAForge-<version>-mac-<arch>.dmg` og dra **IPAForge** til **Applications**.
2. Start den fra Applications (første gang tillater du den slik det er beskrevet ovenfor).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, og kjør den.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Første gangs bruk

Start på **Installer**: den sier hva som må ordnes først, én ting om gangen (et veiledet førstegangsoppsett kommer i en senere utgivelse):

1. **Koble til enheten** og trykk **Trust** på den. Lås den opp først.
2. **Developer Mode** (iOS 16 og nyere): IPAForge får bryteren til å dukke opp i **Settings › Privacy & Security**. Slå den på, så starter enheten på nytt.
3. **Logg inn med Apple ID-en din** og skriv inn koden som vises på den klarerte enheten.
4. **Velg teamet ditt**, hvis Apple ID-en har mer enn ett.
5. **Velg hva som skal installeres:** SideStore, LiveContainer + SideStore, eller dine egne `.ipa`-filer.

Etter at SideStore er installert:
- **Stol på utviklerprofilen:** **Settings › General › VPN & Device Management**.
- **Installer LocalDevVPN** fra App Store; SideStore bruker den til å fornye apper.
- Åpne SideStore og logg inn.

IPAForge legger automatisk ut parkoblingsfilen (pairing) og sertifikatet SideStore trenger.

## Oppdatere og avinstallere

- **Oppdateringer:** IPAForge ser etter en ny versjon hver gang den åpnes.
  - **macOS-appen, Windows-`.exe`-en og AppImage oppdaterer seg selv.** Mens den nye versjonen lastes ned og installeres, viser IPAForge hvor langt den har kommet, og åpnes deretter på nytt av seg selv, og **Nytt i denne versjonen** forteller hva som er endret. Hvis den er frakoblet, åpnes den som den er og sjekker igjen neste gang. Hvis nedlastingen mislykkes, kan du **Prøve igjen**, åpne utgivelsessiden eller bruke versjonen du har for nå.
  - **Pakkene `.msi`, `.deb` og `.rpm` kan ikke oppdatere seg selv.** IPAForge sier fra at en ny versjon er ute og oppgir filen som skal lastes ned. Installer den over den du har: Apple ID-ene, appene og innstillingene dine blir værende.
  - **Hver oppdatering kontrolleres før den installeres.** Filen må ha Sigstore-signaturen som IPAForges utgivelsesarbeidsflyt lagde for den versjonen. En fil som er endret etter utgivelsen, eller som ikke er publisert av arbeidsflyten, avvises.
  - **Nytt i denne versjonen** nederst i sidefeltet viser endringene i hver versjon. Utgivelsesnotatene er på engelsk.
- **Bedriftsproxyer og dine egne servere:** IPAForge stoler på sertifikatene systemet ditt stoler på, i tillegg til sine egne. Hvis bedriften din inspiserer HTTPS, eller du kjører en anisette-server med din egen sertifikatutsteder, legger du sertifikatet til i systemets lager (Keychain Access på macOS, sertifikatbehandleren på Windows, `/usr/local/share/ca-certificates` på Linux).
- **Avinstallere:**
  - **Windows:** Settings › Apps;
  - **macOS:** dra IPAForge til papirkurven;
  - **Linux:** fjern AppImage eller pakken.
- **De lagrede kontoene dine** ligger i systemets nøkkelring. Logg dem ut under **Administrer → Kontoer** før du avinstallerer hvis du vil at de skal bort.

## Problemer?

- [Enhet](../../device.md) forklarer enhetsfeil, og [Apple-konto](../../apple-account.md) forklarer påloggingsfeil. Hver feilmelding oppgir koden sin.
- Står du fortsatt fast? [Opprett en sak](https://github.com/IPAForge/ipaforge/issues/new/choose) med feilkoden. **Legg aldri ut** Apple ID-passordet, verifiseringskoder, parkoblingsfiler, sertifikater eller enhetens UDID.
