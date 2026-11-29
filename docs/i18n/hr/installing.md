[← Natrag na README](../../../README.md) · [Početak rada →](../../getting-started.md)

# Instalacija IPAForgea

> **IPAForge je u alfa fazi.** Prve probne verzije nalaze se na **[stranici Releases](https://github.com/IPAForge/ipaforge/releases)** kao pretizdanja. Rade, ali očekujte poneku grubu ivicu i [prijavite](#problems) što ne radi.

## Preuzimanje

IPAForge preuzmite sa **[stranice Releases](https://github.com/IPAForge/ipaforge/releases)**, i samo odande. Svako izdanje navodi SHA-256 kontrolne sume svojih datoteka u `SHA256SUMS.txt`.

| Vaše računalo | Datoteka |
|---|---|
| **Mac s Apple silicon** (M1 i noviji) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac s Intelom** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; radi i na Windowsima na Armu) | `IPAForge-<version>-win-x64.exe` ili `.msi` za upravljane instalacije |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` radi bilo gdje; `.deb` i `.rpm` integriraju se s upraviteljem paketa |

Datoteke `.zip`, `.blockmap` i `latest*.yml` služe za automatska ažuriranja; ne trebaju vam.

### Provjera preuzimanja

Uz svaku datoteku nalazi se potpis, `<file>.sigstore.json`, koji je izradio tijek izdavanja svojim GitHub identitetom: dokazuje da je datoteku izgradio tijek rada ovog repozitorija iz oznake izdanja i da se od tada nije promijenila. S [cosignom](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Izdanja do 0.1.0-alpha.4 napravljena su prije nego što je repozitorij prešao u organizaciju IPAForge: za njih identitet počinje s `https://github.com/SirReaDy/ipaforge/`.

Sama macOS aplikacija potpisana je IPAForgeovim vlastitim certifikatom. Da provjerite aplikaciju koju ste instalirali:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Mora ispisati točno:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(SHA-256 otisak certifikata je `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Nijedna od tih provjera ne zamjenjuje Appleovu notarizaciju, pa vas sustav i dalje pita prije prvog otvaranja (u nastavku).

### Prvo otvaranje IPAForgea

IPAForge još nije notariziran kod Applea niti potpisan Windows certifikatom, pa vas sustav jednom pita prije otvaranja novog preuzimanja.

**macOS**

1. Otvorite DMG i povucite **IPAForge** u **Aplikacije**.
2. Otvorite IPAForge. macOS kaže *„IPAForge” nije otvoren* jer ga Apple ne može provjeriti. Kliknite **Gotovo** (ne *Premjesti u smeće*).
3. Otvorite **Postavke sustava › Privatnost i sigurnost** i pomaknite se do **Sigurnost**. Pored *„IPAForge” je blokiran radi zaštite vašeg Maca* kliknite **Svejedno otvori**, a zatim potvrdite lozinkom ili Touch ID-jem.
4. IPAForge se otvara i od tada se otvara normalno. Svaka nova verzija koju preuzmete pita još jednom.

Iz Terminala, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` preskače korake 2 i 3.

**Privjesak ključeva.** Kad se prvi put prijavite, macOS pita smije li IPAForge koristiti *IPAForge Safe Storage*, vlastitu stavku privjeska ključeva koja štiti vaše spremljene Apple ID-ove (Chrome, VS Code i Slack svoje čuvaju na isti način). Kliknite **Uvijek dopusti**. Svako izdanje IPAForgea potpisano je istim IPAForge certifikatom, pa ažuriranja ne pitaju ponovno. S opcijom **Ne dopusti** IPAForge i dalje radi, ali Apple ID-ove drži samo dok se ne zatvori, a **Računi** to i kažu.

**Windows.** SmartScreen kaže da je zaštitio vaše računalo: kliknite **Više informacija › Ipak pokreni**.

**Linux** ne provjerava potpise; AppImage učinite izvršnim (u nastavku).

Od verzije 0.1.0-alpha.4 IPAForge se ažurira sam: pogledajte [Ažuriranje i deinstalacija](#updating-and-uninstalling).

## Prije nego počnete

1. **Apple ID.** Besplatan račun je dovoljan. Koristite račun čija dvofaktorska provjera može prikazati kôd na Appleovu uređaju (iPhone, iPad ili Mac). Apple trenutačno odbija provjeru samo putem SMS-a za aplikacije trećih strana.
2. **Vaš iPhone ili iPad s iOS-om 15 ili novijim i postavljenom zaporkom**, te USB kabel koji prenosi podatke.
3. **Što vaše računalo treba da bi komuniciralo s uređajem:**

| Sustav | Što vam treba |
|---|---|
| **Windows** | **Apple Devices** iz Microsoft Storea (ili iTunes s apple.com), što instalira Apple Mobile Device Service |
| **macOS** | Ništa dodatno |
| **Linux** | `usbmuxd`, npr. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; pokreće se kad se uređaj priključi |

**Wi-Fi:** nakon što je uređaj jednom povezan kabelom, IPAForge može instalirati na njega putem Wi-Fi-ja u istoj mreži, i bez pokrenutog usbmuxd-a. Na macOS-u dopustite **IPAForgeu** pronalaženje uređaja na lokalnoj mreži kad se to zatraži (Postavke sustava › Privatnost i sigurnost › Lokalna mreža). Na Windowsima dopustite IPAForge kroz vatrozid ako se to zatraži.

## Instalacija

### Windows
1. Pokrenite `IPAForge-<version>-win-x64.exe` i slijedite instalacijski program (prvi put **Više informacija › Ipak pokreni**).
2. Pokrenite IPAForge iz izbornika Start.

### macOS
1. Otvorite `IPAForge-<version>-mac-<arch>.dmg` i povucite **IPAForge** u **Aplikacije**.
2. Pokrenite ga iz Aplikacija (prvi put ga dopustite kako je gore opisano).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, zatim ga pokrenite.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Prvo pokretanje

Počnite na **Instalacija**: ondje piše što prvo treba popraviti, jednu po jednu stvar (vođeno prvo postavljanje stiže u kasnijem izdanju):

1. **Povežite uređaj** i dodirnite **Vjeruj** na njemu. Prvo ga otključajte.
2. **Način za razvojne programere** (iOS 16 i noviji): IPAForge čini da se prekidač pojavi u **Postavke › Privatnost i sigurnost**. Uključite ga i uređaj će se ponovno pokrenuti.
3. **Prijavite se svojim Apple ID-jem** i unesite kôd prikazan na vašem pouzdanom uređaju.
4. **Odaberite svoj tim**, ako vaš Apple ID ima više od jednog.
5. **Odaberite što instalirati:** SideStore, LiveContainer + SideStore ili vlastite `.ipa` datoteke.

Nakon instalacije SideStorea:
- **Vjerujte razvojnom profilu:** **Postavke › Opće › VPN i upravljanje uređajem**.
- **Instalirajte LocalDevVPN** iz App Storea; SideStore ga koristi za osvježavanje aplikacija.
- Otvorite SideStore i prijavite se.

IPAForge automatski postavlja datoteku za uparivanje i certifikat koje SideStore treba.

## Ažuriranje i deinstalacija

- **Ažuriranja:** IPAForge provjerava ima li nove verzije pri svakom otvaranju.
  - **macOS aplikacija, Windows `.exe` i AppImage ažuriraju se sami.** Dok se nova verzija preuzima i instalira, IPAForge prikazuje koliko je odmaklo, zatim se sam ponovno otvara, a **Što je novo** govori što se promijenilo. Ako je izvan mreže, otvara se kakav jest i provjerava ponovno sljedeći put. Ako preuzimanje ne uspije, možete **Pokušati ponovno**, otvoriti stranicu izdanja ili zasad koristiti verziju koju imate.
  - **Paketi `.msi`, `.deb` i `.rpm` ne mogu se sami ažurirati.** IPAForge kaže da je izašla nova verzija i navodi datoteku za preuzimanje. Instalirajte je preko postojeće: vaši Apple ID-ovi, aplikacije i postavke ostaju.
  - **Svako se ažuriranje provjerava prije instalacije.** Njegova datoteka mora nositi Sigstore potpis koji je tijek izdavanja IPAForgea napravio za tu verziju. Datoteka promijenjena nakon izdanja ili koju on nije objavio odbija se.
  - **Što je novo** na dnu bočne trake navodi promjene u svakoj verziji. Napomene uz izdanje na engleskom su.
- **Korporativni proxyji i vaši vlastiti poslužitelji:** IPAForge vjeruje certifikatima kojima vjeruje vaš sustav, kao i vlastitima. Ako vaša tvrtka pregledava HTTPS ili imate anisette poslužitelj s vlastitim izdavateljem certifikata, dodajte njegov certifikat u spremište sustava (Pristup privjesku ključeva na macOS-u, upravitelj certifikata na Windowsima, `/usr/local/share/ca-certificates` na Linuxu).
- **Deinstalacija:**
  - **Windows:** Postavke › Aplikacije;
  - **macOS:** povucite IPAForge u smeće;
  - **Linux:** uklonite AppImage ili paket.
- **Vaši spremljeni računi** čuvaju se u privjesku ključeva sustava. Odjavite ih u **Upravljanje → Računi** prije deinstalacije ako želite da nestanu.

## Problemi?

- [Uređaj](../../device.md) objašnjava pogreške uređaja, a [Apple račun](../../apple-account.md) pogreške prijave. Svaka poruka o pogrešci navodi svoj kôd.
- Još ne ide? [Otvorite issue](https://github.com/IPAForge/ipaforge/issues/new/choose) s kodom pogreške. **Nikada ne objavljujte** zaporku svog Apple ID-a, kodove za provjeru, datoteke za uparivanje, certifikate ni UDID uređaja.
