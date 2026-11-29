[← Zpět na README](../../../README.md) · [Začínáme →](../../getting-started.md)

# Instalace IPAForge

> **IPAForge je v alfě.** První testovací sestavení jsou na **[stránce Releases](https://github.com/IPAForge/ipaforge/releases)** jako předběžná vydání. Fungují, ale počítejte s drobnými nedostatky a [nahlaste](#problems), co nefunguje.

## Stažení

Stahujte IPAForge ze **[stránky Releases](https://github.com/IPAForge/ipaforge/releases)** a pouze odtud. Každé vydání uvádí kontrolní součty SHA-256 svých souborů v `SHA256SUMS.txt`.

| Váš počítač | Soubor |
|---|---|
| **Mac s čipem Apple silicon** (M1 a novější) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac s procesorem Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; běží i na Windows on Arm) | `IPAForge-<version>-win-x64.exe`, nebo `.msi` pro spravované instalace |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` běží kdekoli; `.deb` a `.rpm` se začleňují do správce balíčků |

Soubory `.zip`, `.blockmap` a `latest*.yml` slouží automatickým aktualizacím; nepotřebujete je.

### Ověření stažení

Vedle každého souboru leží podpis `<file>.sigstore.json`, který vytvořil workflow vydání pod svou identitou na GitHubu: dokazuje, že soubor sestavil workflow tohoto repozitáře z tagu vydání a že se od té doby nezměnil. S nástrojem [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Vydání do verze 0.1.0-alpha.4 vznikla před přesunem repozitáře do organizace IPAForge: u nich identita začíná `https://github.com/SirReaDy/ipaforge/`.

Samotná aplikace pro macOS je podepsána vlastním certifikátem IPAForge. Instalovanou aplikaci ověříte takto:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Musí vypsat přesně:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Otisk certifikátu SHA-256 je `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Ani jedna kontrola nenahrazuje notarizaci Applem, takže se vás systém před prvním otevřením stále zeptá (viz níže).

### První otevření IPAForge

IPAForge zatím není notarizovaný Applem ani podepsaný certifikátem pro Windows, proto se vás systém před otevřením nově staženého souboru jednou zeptá.

**macOS**

1. Otevřete DMG a přetáhněte **IPAForge** do **Applications**.
2. Otevřete IPAForge. macOS napíše *"IPAForge" Not Opened*, protože ho Apple nemůže zkontrolovat. Klikněte na **Done** (ne na *Move to Bin*).
3. Otevřete **System Settings › Privacy & Security** a sjeďte dolů k **Security**. U hlášky *"IPAForge" was blocked to protect your Mac* klikněte na **Open Anyway** a potvrďte heslem nebo Touch ID.
4. IPAForge se otevře a od té chvíle se otevírá normálně. Každá nově stažená verze se zeptá znovu.

V Terminálu vám kroky 2 a 3 ušetří příkaz `xattr -dr com.apple.quarantine /Applications/IPAForge.app`.

**Klíčenka.** Při prvním přihlášení se macOS zeptá, zda smí IPAForge používat *IPAForge Safe Storage*, vlastní položku klíčenky, která chrání vaše uložená Apple ID (stejně si je ukládají Chrome, VS Code a Slack). Klikněte na **Always Allow**. Každé vydání IPAForge je podepsáno stejným certifikátem IPAForge, takže se aktualizace už neptají. Při volbě **Deny** IPAForge stále funguje, ale Apple ID si pamatuje jen do ukončení, a **Účty** na to upozorní.

**Windows.** SmartScreen oznámí, že ochránil váš počítač: klikněte na **More info › Run anyway**.

**Linux** podpisy nekontroluje; AppImage nastavte jako spustitelný (viz níže).

Od verze 0.1.0-alpha.4 se IPAForge aktualizuje sám: viz [Aktualizace a odinstalace](#updating-and-uninstalling).

## Než začnete

1. **Apple ID.** Stačí bezplatný účet. Použijte účet, jehož dvoufázové ověření umí zobrazit kód na zařízení Apple (iPhone, iPad nebo Mac). Apple v současnosti pro aplikace třetích stran odmítá ověření pouze přes SMS.
2. **Váš iPhone nebo iPad s iOS 15 nebo novějším a nastaveným přístupovým kódem** a USB kabel, který přenáší data.
3. **Co počítač potřebuje ke komunikaci se zařízením:**

| Systém | Co potřebujete |
|---|---|
| **Windows** | **Apple Devices** z Microsoft Store (nebo iTunes z apple.com), které nainstaluje službu Apple Mobile Device Service |
| **macOS** | Nic navíc |
| **Linux** | `usbmuxd`, např. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; spustí se po připojení zařízení |

**Wi-Fi:** jakmile bylo zařízení jednou připojeno kabelem, může na něj IPAForge instalovat i přes Wi-Fi ve stejné síti, a to i bez běžícího usbmuxd. V macOS po vyzvání povolte **IPAForge** hledat zařízení v místní síti (System Settings › Privacy & Security › Local Network). Ve Windows po vyzvání povolte IPAForge ve firewallu.

## Instalace

### Windows
1. Spusťte `IPAForge-<version>-win-x64.exe` a postupujte podle instalátoru (poprvé **More info › Run anyway**).
2. Spusťte IPAForge z nabídky Start.

### macOS
1. Otevřete `IPAForge-<version>-mac-<arch>.dmg` a přetáhněte **IPAForge** do **Applications**.
2. Spusťte ho z Applications (poprvé ho povolte podle popisu výše).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage` a pak ho spusťte.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## První spuštění

Začněte na **Instalace**: ukáže, co je třeba opravit jako první, vždy jednu věc (průvodce prvním nastavením přijde v pozdějším vydání):

1. **Připojte zařízení** a klepněte na něm na **Trust** (Důvěřovat). Nejprve ho odemkněte.
2. **Developer Mode** (iOS 16 a novější): IPAForge způsobí, že se přepínač objeví v **Settings › Privacy & Security**. Zapněte ho a zařízení se restartuje.
3. **Přihlaste se svým Apple ID** a zadejte kód zobrazený na důvěryhodném zařízení.
4. **Vyberte svůj tým**, pokud má vaše Apple ID více týmů.
5. **Vyberte, co nainstalovat:** SideStore, LiveContainer + SideStore nebo vlastní soubory `.ipa`.

Po instalaci SideStore:
- **Důvěřujte vývojářskému profilu:** **Settings › General › VPN & Device Management**.
- **Nainstalujte LocalDevVPN** z App Store; SideStore ji používá k obnovení aplikací.
- Otevřete SideStore a přihlaste se.

IPAForge automaticky umístí párovací soubor a certifikát, které SideStore potřebuje.

## Aktualizace a odinstalace

- **Aktualizace:** IPAForge hledá novou verzi při každém otevření.
  - **Aplikace pro macOS, `.exe` pro Windows a AppImage se aktualizují samy.** Během stahování a instalace nové verze IPAForge ukazuje průběh, poté se sám znovu otevře a **Co je nového** řekne, co se změnilo. Pokud je offline, otevře se tak, jak je, a zkontroluje to příště. Pokud stahování selže, můžete **Zkusit znovu**, otevřít stránku vydání, nebo zatím používat verzi, kterou máte.
  - **Balíčky `.msi`, `.deb` a `.rpm` se samy aktualizovat nemohou.** IPAForge oznámí, že je venku nová verze, a uvede soubor ke stažení. Nainstalujte ho přes stávající: vaše Apple ID, aplikace a nastavení zůstanou.
  - **Každá aktualizace se před instalací ověřuje.** Její soubor musí nést podpis Sigstore, který workflow vydání IPAForge vytvořil pro danou verzi. Soubor změněný po vydání nebo jím nepublikovaný se odmítne.
  - **Co je nového** v dolní části postranního panelu uvádí změny v každé verzi. Poznámky k vydání jsou v angličtině.
- **Firemní proxy a vlastní servery:** IPAForge důvěřuje certifikátům, kterým důvěřuje váš systém, a také svým vlastním. Pokud vaše firma kontroluje HTTPS, nebo provozujete server anisette s vlastní certifikační autoritou, přidejte její certifikát do úložiště systému (Keychain Access v macOS, správce certifikátů ve Windows, `/usr/local/share/ca-certificates` v Linuxu).
- **Odinstalace:**
  - **Windows:** Settings › Apps;
  - **macOS:** přetáhněte IPAForge do koše;
  - **Linux:** odstraňte AppImage nebo balíček.
- **Vaše uložené účty** jsou uloženy v systémové klíčence. Pokud je chcete smazat, odhlaste je před odinstalací v **Správa → Účty**.

## Problémy?

- [Zařízení](../../device.md) vysvětluje chyby zařízení a [Účet Apple](../../apple-account.md) vysvětluje chyby přihlášení. Každá chybová zpráva uvádí svůj kód.
- Stále nevíte? [Otevřete issue](https://github.com/IPAForge/ipaforge/issues/new/choose) s kódem chyby. **Nikdy nezveřejňujte** heslo k Apple ID, ověřovací kódy, párovací soubory, certifikáty ani UDID zařízení.
