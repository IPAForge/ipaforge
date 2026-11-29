[← Torna al README](../../../README.md) · [Primers passos →](../../getting-started.md)

# Instal·lar IPAForge

> **IPAForge està en alfa.** Les primeres versions de prova són a la **[pàgina de Releases](https://github.com/IPAForge/ipaforge/releases)** com a versions preliminars. Funcionen, però compta amb alguns errors, i [informa](#problems) del que falli.

## Baixada

Baixa IPAForge de la **[pàgina de Releases](https://github.com/IPAForge/ipaforge/releases)**, i només d'allà. Cada versió inclou les sumes de verificació SHA-256 dels seus fitxers a `SHA256SUMS.txt`.

| El teu ordinador | Fitxer |
|---|---|
| **Mac amb Apple silicon** (M1 i posteriors) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac amb Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; també funciona a Windows on Arm) | `IPAForge-<version>-win-x64.exe`, o `.msi` per a instal·lacions gestionades |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` funciona a qualsevol lloc; `.deb` i `.rpm` s'integren amb el teu gestor de paquets |

Els fitxers `.zip`, `.blockmap` i `latest*.yml` són per a les actualitzacions automàtiques; no els necessites.

### Comprovar una baixada

Cada fitxer té al costat una signatura, `<file>.sigstore.json`, feta pel flux de treball de la versió amb la seva identitat de GitHub: demostra que el fitxer l'ha compilat el flux de treball d'aquest repositori a partir de l'etiqueta de la versió i que no ha canviat des de llavors. Amb [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Les versions fins a la 0.1.0-alpha.4 es van fer abans que el repositori passés a l'organització IPAForge: en aquestes, la identitat comença per `https://github.com/SirReaDy/ipaforge/`.

L'app de macOS està signada amb el certificat propi d'IPAForge. Per comprovar l'app que has instal·lat:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Ha de mostrar exactament:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(L'empremta SHA-256 del certificat és `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Cap de les dues comprovacions no substitueix la notarització d'Apple, de manera que el teu sistema continuarà preguntant abans de la primera obertura (a continuació).

### Obrir IPAForge per primera vegada

IPAForge encara no està notaritzat per Apple ni signat amb un certificat de Windows, així que el teu sistema pregunta una vegada abans d'obrir una baixada nova.

**macOS**

1. Obre el DMG i arrossega **IPAForge** a **Aplicacions**.
2. Obre IPAForge. macOS diu *"IPAForge" Not Opened* perquè Apple no el pot comprovar. Fes clic a **Done** (no a *Move to Bin*).
3. Obre **System Settings › Privacy & Security** i baixa fins a **Security**. Al costat de *"IPAForge" was blocked to protect your Mac*, fes clic a **Open Anyway** i confirma amb la contrasenya o Touch ID.
4. IPAForge s'obre i, a partir d'aleshores, s'obre amb normalitat. Cada versió nova que baixis torna a preguntar una vegada.

Des del Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` t'estalvia els passos 2 i 3.

**El clauer.** La primera vegada que iniciïs la sessió, macOS preguntarà si IPAForge pot utilitzar *IPAForge Safe Storage*, l'element propi del clauer que protegeix els teus Apple ID desats (Chrome, VS Code i Slack guarden els seus de la mateixa manera). Fes clic a **Always Allow**. Totes les versions d'IPAForge es signen amb el mateix certificat d'IPAForge, de manera que les actualitzacions no tornen a preguntar. Amb **Deny**, IPAForge continua funcionant però només conserva els Apple ID fins que es tanca, i **Comptes** ho indica.

**Windows.** SmartScreen diu que ha protegit el teu PC: fes clic a **More info › Run anyway**.

**Linux** no comprova les signatures; fes que l'AppImage sigui executable (a continuació).

A partir de la 0.1.0-alpha.4, IPAForge s'actualitza sol: consulta [Actualitzar i desinstal·lar](#updating-and-uninstalling).

## Abans de començar

1. **Un Apple ID.** Serveix un compte gratuït. Utilitza un compte la verificació en dos passos del qual pugui mostrar un codi en un dispositiu Apple (iPhone, iPad o Mac). Apple rebutja actualment la verificació només per SMS per a apps de tercers.
2. **El teu iPhone o iPad, amb iOS 15 o posterior i un codi d'accés definit**, i un cable USB que transmeti dades.
3. **Què necessita el teu ordinador per comunicar-se amb el dispositiu:**

| Sistema | Què necessites |
|---|---|
| **Windows** | **Apple Devices** de la Microsoft Store (o iTunes d'apple.com), que instal·la l'Apple Mobile Device Service |
| **macOS** | Res addicional |
| **Linux** | `usbmuxd`, p. ex. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; s'inicia en connectar un dispositiu |

**Wi-Fi:** un cop un dispositiu s'ha connectat per cable, IPAForge hi pot instal·lar per Wi-Fi dins la mateixa xarxa, fins i tot sense que usbmuxd estigui en marxa. A macOS, permet que **IPAForge** trobi dispositius a la xarxa local quan et ho demani (System Settings › Privacy & Security › Local Network). A Windows, permet IPAForge al tallafoc si te ho demana.

## Instal·lar

### Windows
1. Executa `IPAForge-<version>-win-x64.exe` i segueix l'instal·lador (la primera vegada, **More info › Run anyway**).
2. Inicia IPAForge des del menú Inici.

### macOS
1. Obre `IPAForge-<version>-mac-<arch>.dmg` i arrossega **IPAForge** a **Aplicacions**.
2. Inicia'l des d'Aplicacions (la primera vegada, permet-lo tal com es descriu més amunt).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage` i després executa'l.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Primera execució

Comença a **Instal·la**: et diu què cal arreglar primer, una cosa cada vegada (una configuració guiada de la primera execució arribarà en una versió posterior):

1. **Connecta el dispositiu** i toca **Trust** (Confia) al dispositiu. Desbloqueja'l abans.
2. **Mode de desenvolupador** (iOS 16 i posteriors): IPAForge fa que aparegui l'interruptor a **Settings › Privacy & Security**. Activa'l i el dispositiu es reiniciarà.
3. **Inicia la sessió amb el teu Apple ID** i introdueix el codi que es mostra al dispositiu de confiança.
4. **Tria el teu equip**, si el teu Apple ID en té més d'un.
5. **Tria què vols instal·lar:** SideStore, LiveContainer + SideStore o els teus propis fitxers `.ipa`.

Després d'instal·lar SideStore:
- **Confia en el perfil de desenvolupador:** **Settings › General › VPN & Device Management**.
- **Instal·la LocalDevVPN** des de l'App Store; SideStore l'utilitza per renovar les apps.
- Obre SideStore i inicia la sessió.

IPAForge col·loca automàticament el fitxer de vinculació i el certificat que SideStore necessita.

## Actualitzar i desinstal·lar

- **Actualitzacions:** IPAForge busca una versió nova cada vegada que s'obre.
  - **L'app de macOS, l'`.exe` de Windows i l'AppImage s'actualitzen sols.** Mentre la nova versió es baixa i s'instal·la, IPAForge mostra com avança, després s'obre de nou per si mateix i **Novetats** diu què ha canviat. Si no hi ha connexió, s'obre tal com és i torna a comprovar la propera vegada. Si la baixada falla, pots **Torna-ho a provar**, obrir la pàgina de la versió o continuar de moment amb la versió que tens.
  - **Els paquets `.msi`, `.deb` i `.rpm` no es poden actualitzar sols.** IPAForge avisa que hi ha una versió nova i indica el fitxer que has de baixar. Instal·la'l sobre el que tens: els teus Apple ID, apps i configuració es conserven.
  - **Cada actualització es comprova abans d'instal·lar-se.** El seu fitxer ha de dur la signatura Sigstore que el flux de treball de versions d'IPAForge va crear per a aquella versió. Es rebutja un fitxer modificat després de la versió o no publicat per aquest flux.
  - **Novetats**, al peu de la barra lateral, llista els canvis de cada versió. Les notes de versió són en anglès.
- **Servidors intermediaris d'empresa i els teus propis servidors:** IPAForge confia en els certificats en què confia el teu sistema, a més dels seus. Si la teva empresa inspecciona l'HTTPS, o executes un servidor anisette amb la teva pròpia autoritat de certificació, afegeix-ne el certificat a l'emmagatzem del sistema (Accés a Clauers a macOS, el gestor de certificats a Windows, `/usr/local/share/ca-certificates` a Linux).
- **Desinstal·lar:**
  - **Windows:** Configuració › Aplicacions;
  - **macOS:** arrossega IPAForge a la paperera;
  - **Linux:** elimina l'AppImage o el paquet.
- **Els teus comptes desats** es conserven al clauer del sistema. Tanca'n la sessió a **Gestió → Comptes** abans de desinstal·lar si vols que desapareguin.

## Problemes?

- [Dispositiu](../../device.md) explica els errors de dispositiu i [Compte d'Apple](../../apple-account.md) explica els errors d'inici de sessió. Cada missatge d'error en diu el codi.
- Encara encallat? [Obre una incidència](https://github.com/IPAForge/ipaforge/issues/new/choose) amb el codi d'error. **No publiquis mai** la contrasenya del teu Apple ID, codis de verificació, fitxers de vinculació, certificats ni l'UDID del dispositiu.
