[← Terug naar README](../../../README.md) · [Aan de slag →](../../getting-started.md)

# IPAForge installeren

> **IPAForge zit in de alfafase.** De eerste testbuilds staan als pre-releases op de **[Releases-pagina](https://github.com/IPAForge/ipaforge/releases)**. Ze werken, maar verwacht nog wat haken en ogen, en [meld](#problems) wat er misgaat.

## Downloaden

Download IPAForge van de **[Releases-pagina](https://github.com/IPAForge/ipaforge/releases)**, en alleen daar. Elke release vermeldt de SHA-256-checksums van de bestanden in `SHA256SUMS.txt`.

| Jouw computer | Bestand |
|---|---|
| **Mac met Apple silicon** (M1 en nieuwer) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac met Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; draait ook op Windows on Arm) | `IPAForge-<version>-win-x64.exe`, of `.msi` voor beheerde installaties |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` draait overal; `.deb` en `.rpm` sluiten aan op je pakketbeheerder |

De bestanden `.zip`, `.blockmap` en `latest*.yml` zijn voor automatische updates; die heb je niet nodig.

### Een download controleren

Naast elk bestand staat een handtekening, `<file>.sigstore.json`, gemaakt door de releaseworkflow met zijn GitHub-identiteit: die bewijst dat het bestand is gebouwd door de workflow van deze repository vanaf de releasetag, en sindsdien niet is gewijzigd. Met [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Releases tot en met 0.1.0-alpha.4 zijn gemaakt voordat de repository naar de IPAForge-organisatie verhuisde: bij die releases begint de identiteit met `https://github.com/SirReaDy/ipaforge/`.

De macOS-app zelf is ondertekend met het eigen certificaat van IPAForge. Zo controleer je de app die je hebt geïnstalleerd:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Het moet exact dit afdrukken:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(De SHA-256-vingerafdruk van het certificaat is `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Geen van beide controles vervangt de notarisatie door Apple, dus je systeem vraagt nog steeds om bevestiging bij het eerste openen (hieronder).

### IPAForge de eerste keer openen

IPAForge is nog niet door Apple genotariseerd of met een Windows-certificaat ondertekend, dus je systeem vraagt één keer om bevestiging voordat het een nieuwe download opent.

**macOS**

1. Open de DMG en sleep **IPAForge** naar **Applications**.
2. Open IPAForge. macOS meldt *"IPAForge" Not Opened* omdat Apple de app niet kan controleren. Klik op **Done** (niet op *Move to Bin*).
3. Open **System Settings › Privacy & Security** en scrol omlaag naar **Security**. Klik naast *"IPAForge" was blocked to protect your Mac* op **Open Anyway** en bevestig met je wachtwoord of Touch ID.
4. IPAForge wordt geopend en opent daarna gewoon. Elke nieuwe versie die je downloadt, vraagt opnieuw één keer.

Vanuit Terminal slaat `xattr -dr com.apple.quarantine /Applications/IPAForge.app` stap 2 en 3 over.

**De sleutelhanger.** Wanneer je voor het eerst inlogt, vraagt macOS of IPAForge *IPAForge Safe Storage* mag gebruiken, het eigen sleutelhangeritem dat je opgeslagen Apple ID's beschermt (Chrome, VS Code en Slack bewaren de hunne op dezelfde manier). Klik op **Always Allow**. Elke IPAForge-release is met hetzelfde IPAForge-certificaat ondertekend, dus updates vragen niet opnieuw. Met **Deny** werkt IPAForge nog steeds, maar bewaart het Apple ID's alleen tot het wordt afgesloten, en **Accounts** meldt dat.

**Windows.** SmartScreen meldt dat het je pc heeft beschermd: klik op **More info › Run anyway**.

**Linux** controleert geen handtekeningen; maak de AppImage uitvoerbaar (hieronder).

Vanaf 0.1.0-alpha.4 werkt IPAForge zichzelf bij: zie [Updaten en verwijderen](#updating-and-uninstalling).

## Voordat je begint

1. **Een Apple ID.** Een gratis account werkt. Gebruik een account waarvan de 2FA een code kan tonen op een Apple-apparaat (iPhone, iPad of Mac). Apple weigert momenteel verificatie uitsluitend via sms voor apps van derden.
2. **Je iPhone of iPad, met iOS 15 of nieuwer en een ingestelde toegangscode**, en een usb-kabel die ook gegevens overdraagt.
3. **Wat je computer nodig heeft om met het apparaat te praten:**

| Systeem | Wat je nodig hebt |
|---|---|
| **Windows** | **Apple Devices** uit de Microsoft Store (of iTunes van apple.com), dat de Apple Mobile Device Service installeert |
| **macOS** | Niets extra's |
| **Linux** | `usbmuxd`, bijv. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; het start zodra een apparaat wordt aangesloten |

**Wi-Fi:** zodra een apparaat een keer met een kabel is verbonden, kan IPAForge er via wifi op hetzelfde netwerk op installeren, ook zonder dat usbmuxd draait. Sta op macOS toe dat **IPAForge** apparaten op je lokale netwerk zoekt wanneer erom wordt gevraagd (System Settings › Privacy & Security › Local Network). Sta op Windows IPAForge toe door de firewall als erom wordt gevraagd.

## Installeren

### Windows
1. Voer `IPAForge-<version>-win-x64.exe` uit en volg het installatieprogramma (de eerste keer **More info › Run anyway**).
2. Start IPAForge via het Startmenu.

### macOS
1. Open `IPAForge-<version>-mac-<arch>.dmg` en sleep **IPAForge** naar **Applications**.
2. Start de app vanuit Applications (de eerste keer toestaan zoals hierboven beschreven).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, en voer het daarna uit.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Eerste keer gebruiken

Begin bij **Installeren**: daar staat wat je eerst moet oplossen, steeds één ding tegelijk (een begeleide eerste installatie volgt in een latere release):

1. **Verbind je apparaat** en tik erop op **Trust**. Ontgrendel het eerst.
2. **Developer Mode** (iOS 16 en nieuwer): IPAForge zorgt dat de schakelaar verschijnt in **Settings › Privacy & Security**. Zet hem aan, waarna het apparaat opnieuw opstart.
3. **Log in met je Apple ID** en voer de code in die op je vertrouwde apparaat verschijnt.
4. **Kies je team**, als je Apple ID er meer dan één heeft.
5. **Kies wat je wilt installeren:** SideStore, LiveContainer + SideStore, of je eigen `.ipa`-bestanden.

Na het installeren van SideStore:
- **Vertrouw het ontwikkelaarsprofiel:** **Settings › General › VPN & Device Management**.
- **Installeer LocalDevVPN** uit de App Store; SideStore gebruikt het om apps te vernieuwen.
- Open SideStore en log in.

IPAForge plaatst het koppelingsbestand (pairing) en het certificaat dat SideStore nodig heeft automatisch.

## Updaten en verwijderen

- **Updates:** IPAForge zoekt bij elke start naar een nieuwe versie.
  - **De macOS-app, de Windows-`.exe` en de AppImage updaten zichzelf.** Terwijl de nieuwe versie wordt gedownload en geïnstalleerd, toont IPAForge de voortgang en start het daarna zelf opnieuw op, en **Wat is er nieuw** vertelt wat er is veranderd. Is het offline, dan start het zoals het is en controleert het de volgende keer opnieuw. Mislukt de download, dan kun je **Opnieuw proberen**, de releasepagina openen of voorlopig de versie gebruiken die je hebt.
  - **De pakketten `.msi`, `.deb` en `.rpm` kunnen zichzelf niet updaten.** IPAForge meldt dat er een nieuwe versie is en noemt het bestand dat je moet downloaden. Installeer het over de bestaande versie heen: je Apple ID's, apps en instellingen blijven behouden.
  - **Elke update wordt gecontroleerd voordat hij wordt geïnstalleerd.** Het bestand moet de Sigstore-handtekening dragen die de releaseworkflow van IPAForge voor die versie heeft gemaakt. Een bestand dat na de release is gewijzigd, of er niet door is gepubliceerd, wordt geweigerd.
  - **Wat is er nieuw** onderaan de zijbalk toont de wijzigingen in elke versie. De releasenotes zijn in het Engels.
- **Bedrijfsproxy's en je eigen servers:** IPAForge vertrouwt de certificaten die je systeem vertrouwt, naast zijn eigen. Inspecteert je bedrijf HTTPS, of draai je een anisette-server met je eigen certificaatautoriteit, voeg dan het certificaat toe aan het certificaatarchief van het systeem (Sleutelhangertoegang op macOS, de certificatenbeheerder op Windows, `/usr/local/share/ca-certificates` op Linux).
- **Verwijderen:**
  - **Windows:** Settings › Apps;
  - **macOS:** sleep IPAForge naar de prullenmand;
  - **Linux:** verwijder de AppImage of het pakket.
- **Je opgeslagen accounts** staan in de sleutelhanger van het systeem. Log ze uit via **Beheren → Accounts** voordat je verwijdert als je ze weg wilt hebben.

## Problemen?

- [Apparaat](../../device.md) legt apparaatfouten uit en [Apple-account](../../apple-account.md) legt inlogfouten uit. Elke foutmelding vermeldt zijn code.
- Kom je er nog niet uit? [Open een issue](https://github.com/IPAForge/ipaforge/issues/new/choose) met de foutcode. **Plaats nooit** je Apple ID-wachtwoord, verificatiecodes, koppelingsbestanden, certificaten of de UDID van je apparaat.
