[← Tilbage til README](../../../README.md) · [Kom i gang →](../../getting-started.md)

# Installer IPAForge

> **IPAForge er i alfa.** De første testbuilds ligger på **[Releases-siden](https://github.com/IPAForge/ipaforge/releases)** som forhåndsudgivelser. De virker, men forvent ujævnheder, og [meld](#problems) venligst, hvad der går i stykker.

## Download

Hent IPAForge fra **[Releases-siden](https://github.com/IPAForge/ipaforge/releases)**, og kun derfra. Hver udgivelse angiver SHA-256-kontrolsummerne for sine filer i `SHA256SUMS.txt`.

| Din computer | Fil |
|---|---|
| **Mac med Apple silicon** (M1 og nyere) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac med Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; kører også på Windows on Arm) | `IPAForge-<version>-win-x64.exe`, eller `.msi` til administrerede installationer |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` kører overalt; `.deb` og `.rpm` integreres med din pakkehåndtering |

Filerne `.zip`, `.blockmap` og `latest*.yml` bruges til automatiske opdateringer; dem har du ikke brug for.

### Kontrol af en download

Hver fil har en signatur ved siden af sig, `<file>.sigstore.json`, lavet af udgivelsesworkflowet med dets GitHub-identitet: den beviser, at filen er bygget af dette repositorys workflow ud fra udgivelsens tag, og at den ikke er ændret siden. Med [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Udgivelser til og med 0.1.0-alpha.4 blev lavet, før repositoryet flyttede til IPAForge-organisationen: for dem starter identiteten med `https://github.com/SirReaDy/ipaforge/`.

Selve macOS-appen er signeret med IPAForges eget certifikat. Sådan kontrollerer du den app, du har installeret:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Den skal udskrive præcis:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Certifikatets SHA-256-fingeraftryk er `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Ingen af kontrollerne erstatter Apples notarisering, så dit system spørger stadig, før du åbner første gang (nedenfor).

### Åbn IPAForge første gang

IPAForge er endnu ikke notariseret af Apple eller signeret med et Windows-certifikat, så dit system spørger én gang, før en ny download åbnes.

**macOS**

1. Åbn DMG-filen og træk **IPAForge** ind i **Applications**.
2. Åbn IPAForge. macOS siger *"IPAForge" Not Opened*, fordi Apple ikke kan kontrollere den. Klik på **Done** (ikke *Move to Bin*).
3. Åbn **System Settings › Privacy & Security** og rul ned til **Security**. Ud for *"IPAForge" was blocked to protect your Mac* klikker du på **Open Anyway** og bekræfter med din adgangskode eller Touch ID.
4. IPAForge åbner, og derefter åbner den normalt. Hver ny version, du henter, spørger igen én gang.

Fra Terminal springer `xattr -dr com.apple.quarantine /Applications/IPAForge.app` trin 2 og 3 over.

**Nøglering.** Første gang du logger ind, spørger macOS, om IPAForge må bruge *IPAForge Safe Storage*, det eget nøgleringsemne, der beskytter dine gemte Apple ID'er (Chrome, VS Code og Slack gemmer deres på samme måde). Klik på **Always Allow**. Hver IPAForge-udgivelse er signeret med det samme IPAForge-certifikat, så opdateringer spørger ikke igen. Med **Deny** virker IPAForge stadig, men beholder kun Apple ID'er, indtil den lukkes, og **Konti** siger det.

**Windows.** SmartScreen siger, at den har beskyttet din pc: klik på **More info › Run anyway**.

**Linux** kontrollerer ikke signaturer; gør AppImage-filen eksekverbar (nedenfor).

Fra og med 0.1.0-alpha.4 opdaterer IPAForge sig selv: se [Opdatering og afinstallation](#updating-and-uninstalling).

## Før du går i gang

1. **Et Apple ID.** En gratis konto virker. Brug en konto, hvis tofaktorgodkendelse kan vise en kode på en Apple-enhed (iPhone, iPad eller Mac). Apple afviser i øjeblikket verifikation kun via SMS for tredjepartsapps.
2. **Din iPhone eller iPad med iOS 15 eller nyere og en adgangskode sat**, og et USB-kabel, der kan overføre data.
3. **Hvad din computer skal bruge for at tale med enheden:**

| System | Hvad du skal bruge |
|---|---|
| **Windows** | **Apple Devices** fra Microsoft Store (eller iTunes fra apple.com), som installerer Apple Mobile Device Service |
| **macOS** | Intet ekstra |
| **Linux** | `usbmuxd`, f.eks. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; den starter, når en enhed tilsluttes |

**Wi-Fi:** når en enhed én gang har været forbundet med kabel, kan IPAForge installere på den over Wi-Fi på samme netværk, også uden at usbmuxd kører. På macOS skal du tillade, at **IPAForge** finder enheder på dit lokale netværk, når du bliver spurgt (System Settings › Privacy & Security › Local Network). På Windows skal du tillade IPAForge gennem firewallen, hvis du bliver spurgt.

## Installer

### Windows
1. Kør `IPAForge-<version>-win-x64.exe` og følg installationsprogrammet (første gang **More info › Run anyway**).
2. Start IPAForge fra Start-menuen.

### macOS
1. Åbn `IPAForge-<version>-mac-<arch>.dmg` og træk **IPAForge** ind i **Applications**.
2. Start den fra Applications (første gang skal du tillade den som beskrevet ovenfor).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, og kør den derefter.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Første kørsel

Start på **Installer**: den fortæller, hvad der skal rettes først, én ting ad gangen (en guidet førstegangsopsætning kommer i en senere udgivelse):

1. **Tilslut din enhed** og tryk på **Trust** (Tillad) på den. Lås den op først.
2. **Developer Mode** (iOS 16 og nyere): IPAForge får kontakten til at dukke op i **Settings › Privacy & Security**. Slå den til, og enheden genstarter.
3. **Log ind med dit Apple ID** og indtast koden, der vises på din betroede enhed.
4. **Vælg dit team**, hvis dit Apple ID har mere end ét.
5. **Vælg, hvad der skal installeres:** SideStore, LiveContainer + SideStore eller dine egne `.ipa`-filer.

Efter installation af SideStore:
- **Stol på udviklerprofilen:** **Settings › General › VPN & Device Management**.
- **Installer LocalDevVPN** fra App Store; SideStore bruger den til at forny apps.
- Åbn SideStore og log ind.

IPAForge lægger automatisk den parringsfil og det certifikat på plads, som SideStore skal bruge.

## Opdatering og afinstallation

- **Opdateringer:** IPAForge leder efter en ny version, hver gang den åbnes.
  - **macOS-appen, Windows-`.exe`-filen og AppImage opdaterer sig selv.** Mens den nye version hentes og installeres, viser IPAForge, hvor langt den er, og åbner så igen af sig selv, og **Nyheder** fortæller, hvad der er ændret. Er den offline, åbner den, som den er, og tjekker igen næste gang. Hvis hentningen mislykkes, kan du **Prøv igen**, åbne udgivelsessiden eller indtil videre bruge den version, du har.
  - **Pakkerne `.msi`, `.deb` og `.rpm` kan ikke opdatere sig selv.** IPAForge fortæller, at der er en ny version, og angiver den fil, du skal hente. Installer den oven på den, du har: dine Apple ID'er, apps og indstillinger bliver.
  - **Hver opdatering kontrolleres, før den installeres.** Dens fil skal bære den Sigstore-signatur, som IPAForges udgivelsesworkflow lavede til den version. En fil, der er ændret efter udgivelsen eller ikke udgivet af den, afvises.
  - **Nyheder** nederst i sidepanelet viser ændringerne i hver version. Udgivelsesnoterne er på engelsk.
- **Virksomhedsproxyer og dine egne servere:** IPAForge stoler på de certifikater, dit system stoler på, ud over sine egne. Hvis din virksomhed inspicerer HTTPS, eller du kører en anisette-server med din egen certifikatudsteder, skal du tilføje dens certifikat til systemets lager (Keychain Access på macOS, certifikathåndteringen på Windows, `/usr/local/share/ca-certificates` på Linux).
- **Afinstaller:**
  - **Windows:** Settings › Apps;
  - **macOS:** træk IPAForge i papirkurven;
  - **Linux:** fjern AppImage-filen eller pakken.
- **Dine gemte konti** opbevares i systemets nøglering. Log dem ud under **Administrer → Konti**, før du afinstallerer, hvis du vil have dem væk.

## Problemer?

- [Enhed](../../device.md) forklarer enhedsfejl, og [Apple-konto](../../apple-account.md) forklarer loginfejl. Hver fejlmeddelelse angiver sin kode.
- Sidder du stadig fast? [Opret en issue](https://github.com/IPAForge/ipaforge/issues/new/choose) med fejlkoden. **Del aldrig** din Apple ID-adgangskode, verifikationskoder, parringsfiler, certifikater eller enhedens UDID.
