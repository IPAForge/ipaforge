[← Tillbaka till README](../../../README.md) · [Kom igång →](../../getting-started.md)

# Installera IPAForge

> **IPAForge är i alfa.** De första testbyggena finns på **[sidan Releases](https://github.com/IPAForge/ipaforge/releases)** som förhandsversioner. De fungerar, men räkna med skavanker, och [rapportera](#problems) vad som går sönder.

## Ladda ner

Hämta IPAForge från **[sidan Releases](https://github.com/IPAForge/ipaforge/releases)**, och bara därifrån. Varje version listar sina filers SHA-256-kontrollsummor i `SHA256SUMS.txt`.

| Din dator | Fil |
|---|---|
| **Mac med Apple silicon** (M1 och senare) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac med Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; fungerar även på Windows on Arm) | `IPAForge-<version>-win-x64.exe`, eller `.msi` för hanterade installationer |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` fungerar överallt; `.deb` och `.rpm` integreras med din pakethanterare |

Filerna `.zip`, `.blockmap` och `latest*.yml` är till för automatiska uppdateringar; du behöver dem inte.

### Kontrollera en nedladdning

Varje fil har en signatur bredvid sig, `<file>.sigstore.json`, skapad av release-arbetsflödet med dess GitHub-identitet: den bevisar att filen byggdes av det här förrådets arbetsflöde från versionens tagg och inte har ändrats sedan dess. Med [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Versioner till och med 0.1.0-alpha.4 gjordes innan förrådet flyttade till organisationen IPAForge: för dem börjar identiteten med `https://github.com/SirReaDy/ipaforge/`.

Själva macOS-appen är signerad med IPAForges eget certifikat. Så här kontrollerar du appen du installerade:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Den måste skriva ut exakt:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Certifikatets SHA-256-fingeravtryck är `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Ingen av kontrollerna ersätter Apples notarisering, så ditt system frågar fortfarande före första öppnandet (nedan).

### Öppna IPAForge första gången

IPAForge är ännu inte notariserat av Apple eller signerat med ett Windows-certifikat, så ditt system frågar en gång innan det öppnar en ny nedladdning.

**macOS**

1. Öppna DMG-filen och dra **IPAForge** till **Program**.
2. Öppna IPAForge. macOS säger *"IPAForge" öppnades inte* eftersom Apple inte kan kontrollera det. Klicka på **Klar** (inte *Flytta till papperskorgen*).
3. Öppna **Systeminställningar › Integritet och säkerhet** och scrolla ner till **Säkerhet**. Bredvid *"IPAForge" blockerades för att skydda din Mac* klickar du på **Öppna ändå** och bekräftar sedan med ditt lösenord eller Touch ID.
4. IPAForge öppnas, och därefter öppnas det som vanligt. Varje ny version du laddar ner frågar en gång till.

Från Terminal hoppar `xattr -dr com.apple.quarantine /Applications/IPAForge.app` över steg 2 och 3.

**Nyckelringen.** Första gången du loggar in frågar macOS om IPAForge får använda *IPAForge Safe Storage*, den egna nyckelringsposten som skyddar dina sparade Apple-ID:n (Chrome, VS Code och Slack förvarar sina på samma sätt). Klicka på **Tillåt alltid**. Varje IPAForge-version är signerad med samma IPAForge-certifikat, så uppdateringar frågar inte igen. Med **Neka** fungerar IPAForge fortfarande men behåller Apple-ID:n bara tills det avslutas, och **Konton** säger det.

**Windows.** SmartScreen säger att det skyddade din dator: klicka på **Mer information › Kör ändå**.

**Linux** kontrollerar inte signaturer; gör AppImage körbar (nedan).

Från och med 0.1.0-alpha.4 uppdaterar IPAForge sig självt: se [Uppdatera och avinstallera](#updating-and-uninstalling).

## Innan du börjar

1. **Ett Apple-ID.** Ett gratiskonto fungerar. Använd ett konto vars tvåfaktorsautentisering kan visa en kod på en Apple-enhet (iPhone, iPad eller Mac). Apple vägrar för närvarande verifiering enbart via SMS för tredjepartsappar.
2. **Din iPhone eller iPad, med iOS 15 eller senare och en kod inställd**, och en USB-kabel som överför data.
3. **Vad din dator behöver för att prata med enheten:**

| System | Vad du behöver |
|---|---|
| **Windows** | **Apple Devices** från Microsoft Store (eller iTunes från apple.com), som installerar Apple Mobile Device Service |
| **macOS** | Inget extra |
| **Linux** | `usbmuxd`, t.ex. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; den startar när en enhet ansluts |

**Wi-Fi:** när en enhet har anslutits med kabel kan IPAForge installera på den över Wi-Fi i samma nätverk, även utan att usbmuxd körs. På macOS tillåter du **IPAForge** att hitta enheter i ditt lokala nätverk när du blir tillfrågad (Systeminställningar › Integritet och säkerhet › Lokalt nätverk). På Windows tillåter du IPAForge genom brandväggen om du blir tillfrågad.

## Installera

### Windows
1. Kör `IPAForge-<version>-win-x64.exe` och följ installationsprogrammet (första gången **Mer information › Kör ändå**).
2. Starta IPAForge från Start-menyn.

### macOS
1. Öppna `IPAForge-<version>-mac-<arch>.dmg` och dra **IPAForge** till **Program**.
2. Starta det från Program (första gången tillåter du det enligt beskrivningen ovan).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, kör den sedan.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Första körningen

Börja på **Installera**: den säger vad som ska åtgärdas först, en sak i taget (en guidad första konfiguration kommer i en senare version):

1. **Anslut din enhet** och tryck på **Lita på** på den. Lås upp den först.
2. **Utvecklarläge** (iOS 16 och senare): IPAForge får reglaget att dyka upp i **Inställningar › Integritet och säkerhet**. Slå på det, så startar enheten om.
3. **Logga in med ditt Apple-ID** och ange koden som visas på din betrodda enhet.
4. **Välj ditt team**, om ditt Apple-ID har fler än ett.
5. **Välj vad som ska installeras:** SideStore, LiveContainer + SideStore eller dina egna `.ipa`-filer.

Efter att SideStore har installerats:
- **Lita på utvecklarprofilen:** **Inställningar › Allmänt › VPN och enhetshantering**.
- **Installera LocalDevVPN** från App Store; SideStore använder det för att förnya appar.
- Öppna SideStore och logga in.

IPAForge lägger automatiskt dit parkopplingsfilen och certifikatet som SideStore behöver.

## Uppdatera och avinstallera

- **Uppdateringar:** IPAForge söker efter en ny version varje gång det öppnas.
  - **macOS-appen, Windows-`.exe` och AppImage uppdaterar sig själva.** Medan den nya versionen laddas ner och installeras visar IPAForge hur långt det har kommit, öppnas sedan igen av sig självt, och **Nyheter** berättar vad som ändrats. Är det offline öppnas det som det är och kontrollerar igen nästa gång. Misslyckas nedladdningen kan du **Försöka igen**, öppna versionssidan eller tills vidare använda versionen du har.
  - **Paketen `.msi`, `.deb` och `.rpm` kan inte uppdatera sig själva.** IPAForge säger att en ny version finns och namnger filen att ladda ner. Installera den över den du har: dina Apple-ID:n, appar och inställningar finns kvar.
  - **Varje uppdatering kontrolleras innan den installeras.** Dess fil måste bära den Sigstore-signatur som IPAForges release-arbetsflöde skapade för den versionen. En fil som ändrats efter utgivningen, eller inte publicerats av det, nekas.
  - **Nyheter** längst ner i sidofältet listar ändringarna i varje version. Versionsanteckningarna är på engelska.
- **Företagsproxyer och egna servrar:** IPAForge litar på de certifikat som ditt system litar på, förutom sina egna. Om ditt företag granskar HTTPS, eller om du kör en anisette-server med egen certifikatutfärdare, lägg till dess certifikat i systemets lager (Nyckelhanterare på macOS, certifikathanteraren på Windows, `/usr/local/share/ca-certificates` på Linux).
- **Avinstallera:**
  - **Windows:** Inställningar › Appar;
  - **macOS:** dra IPAForge till papperskorgen;
  - **Linux:** ta bort AppImage eller paketet.
- **Dina sparade konton** förvaras i systemets nyckelring. Logga ut dem i **Hantera → Konton** före avinstallationen om du vill att de ska försvinna.

## Problem?

- [Enhet](../../device.md) förklarar enhetsfel och [Apple-konto](../../apple-account.md) förklarar inloggningsfel. Varje felmeddelande anger sin kod.
- Kommer du fortfarande inte vidare? [Öppna ett ärende](https://github.com/IPAForge/ipaforge/issues/new/choose) med felkoden. **Publicera aldrig** ditt Apple-ID-lösenord, verifieringskoder, parkopplingsfiler, certifikat eller enhetens UDID.
