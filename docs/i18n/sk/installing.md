[← Späť na README](../../../README.md) · [Začíname →](../../getting-started.md)

# Inštalácia IPAForge

> **IPAForge je v alfe.** Prvé testovacie zostavenia nájdeš na **[stránke Releases](https://github.com/IPAForge/ipaforge/releases)** ako predbežné verzie. Fungujú, ale rátaj s nedostatkami a [nahlás](#problems), čo sa pokazí.

## Stiahnutie

IPAForge si stiahni zo **[stránky Releases](https://github.com/IPAForge/ipaforge/releases)** a iba odtiaľ. Každé vydanie uvádza kontrolné súčty SHA-256 svojich súborov v `SHA256SUMS.txt`.

| Tvoj počítač | Súbor |
|---|---|
| **Mac s čipom Apple silicon** (M1 a novšie) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac s procesorom Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; beží aj na Windows on Arm) | `IPAForge-<version>-win-x64.exe`, alebo `.msi` pre spravované inštalácie |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` funguje všade; `.deb` a `.rpm` sa začlenia do správcu balíkov |

Súbory `.zip`, `.blockmap` a `latest*.yml` slúžia na automatické aktualizácie; nepotrebuješ ich.

### Overenie stiahnutého súboru

Každý súbor má vedľa seba podpis `<file>.sigstore.json`, ktorý vytvoril pracovný postup vydania pod svojou identitou na GitHube: dokazuje, že súbor zostavil pracovný postup tohto repozitára z tagu vydania a že sa odvtedy nezmenil. S nástrojom [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Vydania do 0.1.0-alpha.4 vznikli predtým, než sa repozitár presunul do organizácie IPAForge: pri nich identita začína `https://github.com/SirReaDy/ipaforge/`.

Samotná aplikácia pre macOS je podpísaná vlastným certifikátom IPAForge. Takto skontroluješ nainštalovanú aplikáciu:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Musí vypísať presne:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Odtlačok SHA-256 certifikátu je `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Ani jedna z kontrol nenahrádza notarizáciu od Apple, takže systém sa pred prvým otvorením stále opýta (nižšie).

### Prvé otvorenie IPAForge

IPAForge ešte nie je notarizovaný spoločnosťou Apple ani podpísaný certifikátom pre Windows, takže sa systém pred otvorením novo stiahnutého súboru raz opýta.

**macOS**

1. Otvor DMG a presuň **IPAForge** do **Aplikácií**.
2. Otvor IPAForge. macOS napíše *Aplikáciu „IPAForge“ sa nepodarilo otvoriť*, pretože ju Apple nemôže skontrolovať. Klikni na **Hotovo** (nie na *Presunúť do koša*).
3. Otvor **Nastavenia systému › Súkromie a zabezpečenie** a posuň sa nadol do časti **Zabezpečenie**. Pri texte *Aplikácia „IPAForge“ bola zablokovaná na ochranu tvojho Macu* klikni na **Napriek tomu otvoriť** a potvrď heslom alebo Touch ID.
4. IPAForge sa otvorí a odteraz sa otvára normálne. Každá nová stiahnutá verzia sa opýta znova.

V Termináli môžeš kroky 2 a 3 preskočiť príkazom `xattr -dr com.apple.quarantine /Applications/IPAForge.app`.

**Kľúčenka.** Pri prvom prihlásení sa macOS opýta, či smie IPAForge použiť *IPAForge Safe Storage*, vlastnú položku kľúčenky, ktorá chráni tvoje uložené Apple ID (Chrome, VS Code a Slack si ich uchovávajú rovnako). Klikni na **Vždy povoliť**. Každé vydanie IPAForge je podpísané rovnakým certifikátom IPAForge, takže aktualizácie sa už nepýtajú. Pri **Zamietnuť** IPAForge stále funguje, ale Apple ID si pamätá len do ukončenia a **Účty** na to upozorní.

**Windows.** SmartScreen napíše, že ochránil tvoj počítač: klikni na **Ďalšie informácie › Napriek tomu spustiť**.

**Linux** podpisy nekontroluje; AppImage nastav ako spustiteľný (nižšie).

Od 0.1.0-alpha.4 sa IPAForge aktualizuje sám: pozri [Aktualizácia a odinštalovanie](#updating-and-uninstalling).

## Skôr než začneš

1. **Apple ID.** Stačí bezplatný účet. Použi účet, ktorého dvojfaktorové overenie vie zobraziť kód na zariadení Apple (iPhone, iPad alebo Mac). Apple momentálne odmieta overenie len cez SMS pre aplikácie tretích strán.
2. **Tvoj iPhone alebo iPad s iOS 15 alebo novším a s nastaveným prístupovým kódom** a USB kábel, ktorý prenáša dáta.
3. **Čo potrebuje tvoj počítač na komunikáciu so zariadením:**

| Systém | Čo potrebuješ |
|---|---|
| **Windows** | **Apple Devices** z Microsoft Store (alebo iTunes z apple.com), ktorý nainštaluje službu Apple Mobile Device Service |
| **macOS** | Nič navyše |
| **Linux** | `usbmuxd`, napr. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; spustí sa po pripojení zariadenia |

**Wi-Fi:** keď bolo zariadenie raz pripojené káblom, IPAForge doň vie inštalovať aj cez Wi-Fi v rovnakej sieti, a to aj bez bežiaceho usbmuxd. V macOS povoľ **IPAForge** hľadať zariadenia v lokálnej sieti, keď sa ťa na to opýta (Nastavenia systému › Súkromie a zabezpečenie › Lokálna sieť). Vo Windows povoľ IPAForge v bráne firewall, ak sa ťa opýta.

## Inštalácia

### Windows
1. Spusti `IPAForge-<version>-win-x64.exe` a postupuj podľa inštalátora (prvýkrát **Ďalšie informácie › Napriek tomu spustiť**).
2. Spusti IPAForge z ponuky Štart.

### macOS
1. Otvor `IPAForge-<version>-mac-<arch>.dmg` a presuň **IPAForge** do **Aplikácií**.
2. Spusti ho z Aplikácií (prvýkrát ho povoľ podľa popisu vyššie).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage` a potom ho spusti.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Prvé spustenie

Začni v **Inštalácii**: povie ti, čo opraviť ako prvé, vždy jednu vec (sprievodca prvým spustením pribudne v neskoršom vydaní):

1. **Pripoj zariadenie** a ťukni na ňom na **Dôverovať**. Najprv ho odomkni.
2. **Vývojársky režim** (iOS 16 a novší): IPAForge zabezpečí, že sa prepínač zobrazí v **Nastavenia › Súkromie a zabezpečenie**. Zapni ho a zariadenie sa reštartuje.
3. **Prihlás sa svojím Apple ID** a zadaj kód zobrazený na dôveryhodnom zariadení.
4. **Vyber svoj tím**, ak má tvoje Apple ID viac tímov.
5. **Vyber, čo nainštalovať:** SideStore, LiveContainer + SideStore alebo vlastné súbory `.ipa`.

Po inštalácii SideStore:
- **Dôveruj vývojárskemu profilu:** **Nastavenia › Všeobecné › VPN a správa zariadenia**.
- **Nainštaluj LocalDevVPN** z App Store; SideStore ho používa na obnovovanie aplikácií.
- Otvor SideStore a prihlás sa.

IPAForge automaticky umiestni párovací súbor a certifikát, ktoré SideStore potrebuje.

## Aktualizácia a odinštalovanie

- **Aktualizácie:** IPAForge pri každom otvorení skontroluje, či nie je nová verzia.
  - **Aplikácia pre macOS, `.exe` pre Windows a AppImage sa aktualizujú samy.** Kým sa nová verzia sťahuje a inštaluje, IPAForge zobrazuje priebeh, potom sa sám znova otvorí a **Čo je nové** povie, čo sa zmenilo. Ak je offline, otvorí sa tak, ako je, a skontroluje znova nabudúce. Ak sa sťahovanie nepodarí, môžeš **Skúsiť znova**, otvoriť stránku vydania alebo zatiaľ použiť verziu, ktorú máš.
  - **Balíky `.msi`, `.deb` a `.rpm` sa samy aktualizovať nevedia.** IPAForge oznámi, že vyšla nová verzia, a uvedie súbor na stiahnutie. Nainštaluj ho cez tú, ktorú máš: tvoje Apple ID, aplikácie a nastavenia zostanú.
  - **Každá aktualizácia sa pred inštaláciou overí.** Jej súbor musí niesť podpis Sigstore, ktorý pre danú verziu vytvoril pracovný postup vydania IPAForge. Súbor zmenený po vydaní alebo nepublikovaný ním sa odmietne.
  - **Čo je nové** na konci bočného panela uvádza zmeny v každej verzii. Poznámky k vydaniu sú v angličtine.
- **Firemné proxy a vlastné servery:** IPAForge dôveruje certifikátom, ktorým dôveruje tvoj systém, popri vlastných. Ak vaša firma kontroluje HTTPS, alebo prevádzkuješ server anisette s vlastnou certifikačnou autoritou, pridaj jej certifikát do úložiska systému (Kľúčenka v macOS, správca certifikátov vo Windows, `/usr/local/share/ca-certificates` v Linuxe).
- **Odinštalovanie:**
  - **Windows:** Nastavenia › Aplikácie;
  - **macOS:** presuň IPAForge do koša;
  - **Linux:** odstráň AppImage alebo balík.
- **Tvoje uložené účty** sú v systémovej kľúčenke. Ak ich chceš zmazať, odhlás ich v **Správa → Účty** pred odinštalovaním.

## Problémy?

- [Zariadenie](../../device.md) vysvetľuje chyby zariadenia a [Účet Apple](../../apple-account.md) chyby prihlásenia. Každá chybová správa uvádza svoj kód.
- Stále si zaseknutý? [Otvor issue](https://github.com/IPAForge/ipaforge/issues/new/choose) s kódom chyby. **Nikdy nezverejňuj** heslo k Apple ID, overovacie kódy, párovacie súbory, certifikáty ani UDID zariadenia.
