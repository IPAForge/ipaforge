[← Torna al README](../../../README.md) · [Per iniziare →](../../getting-started.md)

# Installare IPAForge

> **IPAForge è in fase alpha.** Le prime build di prova si trovano nella **[pagina Releases](https://github.com/IPAForge/ipaforge/releases)** come pre-release. Funzionano, ma aspettati qualche spigolo, e [segnala](#problems) ciò che non va.

## Download

Scarica IPAForge dalla **[pagina Releases](https://github.com/IPAForge/ipaforge/releases)**, e solo da lì. Ogni release elenca i checksum SHA-256 dei suoi file in `SHA256SUMS.txt`.

| Il tuo computer | File |
|---|---|
| **Mac con Apple silicon** (M1 e successivi) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac con Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; funziona anche su Windows on Arm) | `IPAForge-<version>-win-x64.exe`, oppure `.msi` per le installazioni gestite |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` funziona ovunque; `.deb` e `.rpm` si integrano con il gestore di pacchetti |

I file `.zip`, `.blockmap` e `latest*.yml` servono agli aggiornamenti automatici; non ti occorrono.

### Verificare un download

Ogni file ha accanto una firma, `<file>.sigstore.json`, creata dal workflow di release con la sua identità GitHub: dimostra che il file è stato costruito dal workflow di questo repository a partire dal tag della release e che da allora non è stato modificato. Con [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Le release fino alla 0.1.0-alpha.4 sono state create prima che il repository passasse all'organizzazione IPAForge: per quelle, l'identità inizia con `https://github.com/SirReaDy/ipaforge/`.

L'app per macOS è firmata con il certificato di IPAForge. Per verificare l'app che hai installato:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Deve stampare esattamente:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(L'impronta SHA-256 del certificato è `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Nessuna delle due verifiche sostituisce la notarizzazione di Apple, quindi il sistema ti chiede comunque conferma alla prima apertura (sotto).

### Aprire IPAForge la prima volta

IPAForge non è ancora notarizzato da Apple né firmato con un certificato Windows, quindi il sistema ti chiede conferma una volta prima di aprire un nuovo download.

**macOS**

1. Apri il DMG e trascina **IPAForge** in **Applicazioni**.
2. Apri IPAForge. macOS dice *"IPAForge" non aperto* perché Apple non può verificarlo. Fai clic su **Fine** (non su *Sposta nel Cestino*).
3. Apri **Impostazioni di Sistema › Privacy e sicurezza** e scorri fino a **Sicurezza**. Accanto a *"IPAForge" è stato bloccato per proteggere il Mac*, fai clic su **Apri comunque**, poi conferma con la password o con Touch ID.
4. IPAForge si apre e da quel momento si apre normalmente. Ogni nuova versione che scarichi chiede conferma ancora una volta.

Da Terminale, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` salta i passaggi 2 e 3.

**Il portachiavi.** La prima volta che accedi, macOS chiede se IPAForge può usare *IPAForge Safe Storage*, l'elemento del portachiavi che gli è proprio e che protegge i tuoi Apple ID salvati (Chrome, VS Code e Slack conservano i loro allo stesso modo). Fai clic su **Consenti sempre**. Ogni release di IPAForge è firmata con lo stesso certificato IPAForge, quindi gli aggiornamenti non lo chiedono di nuovo. Con **Nega**, IPAForge funziona comunque ma conserva gli Apple ID solo finché non viene chiuso, e **Account** lo segnala.

**Windows.** SmartScreen dice di aver protetto il PC: fai clic su **Ulteriori informazioni › Esegui comunque**.

**Linux** non controlla le firme; rendi eseguibile l'AppImage (sotto).

Dalla 0.1.0-alpha.4 in poi IPAForge si aggiorna da solo: vedi [Aggiornare e disinstallare](#updating-and-uninstalling).

## Prima di iniziare

1. **Un Apple ID.** Basta un account gratuito. Usa un account la cui verifica in due passaggi possa mostrare un codice su un dispositivo Apple (iPhone, iPad o Mac). Al momento Apple rifiuta la verifica solo via SMS per le app di terze parti.
2. **Il tuo iPhone o iPad, con iOS 15 o successivo e un codice impostato**, e un cavo USB che trasporti dati.
3. **Cosa serve al computer per comunicare con il dispositivo:**

| Sistema | Cosa ti serve |
|---|---|
| **Windows** | **Apple Devices** dal Microsoft Store (o iTunes da apple.com), che installa l'Apple Mobile Device Service |
| **macOS** | Niente di aggiuntivo |
| **Linux** | `usbmuxd`, ad es. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; si avvia quando colleghi un dispositivo |

**Wi-Fi:** dopo che un dispositivo è stato collegato con il cavo, IPAForge può installarvi le app via Wi-Fi sulla stessa rete, anche senza usbmuxd in esecuzione. Su macOS, quando richiesto, consenti a **IPAForge** di trovare i dispositivi sulla rete locale (Impostazioni di Sistema › Privacy e sicurezza › Rete locale). Su Windows, consenti IPAForge nel firewall se richiesto.

## Installare

### Windows
1. Esegui `IPAForge-<version>-win-x64.exe` e segui il programma di installazione (la prima volta, **Ulteriori informazioni › Esegui comunque**).
2. Avvia IPAForge dal menu Start.

### macOS
1. Apri `IPAForge-<version>-mac-<arch>.dmg` e trascina **IPAForge** in **Applicazioni**.
2. Avvialo da Applicazioni (la prima volta, consentilo come descritto sopra).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, poi eseguilo.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Primo avvio

Parti da **Installa**: dice cosa sistemare per primo, una cosa alla volta (una configurazione guidata al primo avvio arriverà in una release successiva):

1. **Collega il dispositivo** e tocca **Autorizza** su di esso. Sbloccalo prima.
2. **Modalità sviluppatore** (iOS 16 e successivi): IPAForge fa comparire l'interruttore in **Impostazioni › Privacy e sicurezza**. Attivalo e il dispositivo si riavvia.
3. **Accedi con il tuo Apple ID** e inserisci il codice mostrato sul dispositivo autorizzato.
4. **Scegli il tuo team**, se il tuo Apple ID ne ha più di uno.
5. **Scegli cosa installare:** SideStore, LiveContainer + SideStore, oppure i tuoi file `.ipa`.

Dopo aver installato SideStore:
- **Autorizza il profilo sviluppatore:** **Impostazioni › Generali › VPN e gestione dispositivo**.
- **Installa LocalDevVPN** dall'App Store; SideStore lo usa per rinnovare le app.
- Apri SideStore e accedi.

IPAForge colloca automaticamente il file di associazione e il certificato di cui SideStore ha bisogno.

## Aggiornare e disinstallare

- **Aggiornamenti:** IPAForge cerca una nuova versione a ogni apertura.
  - **L'app per macOS, il `.exe` per Windows e l'AppImage si aggiornano da soli.** Mentre la nuova versione si scarica e si installa, IPAForge mostra a che punto è, poi si riapre da solo, e **Novità** spiega cosa è cambiato. Se è offline si apre così com'è e ricontrolla la volta dopo. Se il download non riesce puoi **Riprovare**, aprire la pagina della release o usare per ora la versione che hai.
  - **I pacchetti `.msi`, `.deb` e `.rpm` non possono aggiornarsi da soli.** IPAForge segnala che è uscita una nuova versione e indica il file da scaricare. Installalo sopra quello che hai: i tuoi Apple ID, le app e le impostazioni restano.
  - **Ogni aggiornamento viene verificato prima dell'installazione.** Il suo file deve avere la firma Sigstore che il workflow di release di IPAForge ha creato per quella versione. Un file modificato dopo la release, o non pubblicato da quel workflow, viene rifiutato.
  - **Novità** in fondo alla barra laterale elenca le modifiche di ogni versione. Le note di rilascio sono in inglese.
- **Proxy aziendali e server tuoi:** IPAForge si fida dei certificati di cui si fida il tuo sistema, oltre ai propri. Se la tua azienda ispeziona l'HTTPS, o gestisci un server anisette con una tua autorità di certificazione, aggiungi il suo certificato all'archivio del sistema (Accesso Portachiavi su macOS, il gestore dei certificati su Windows, `/usr/local/share/ca-certificates` su Linux).
- **Disinstallare:**
  - **Windows:** Impostazioni › App;
  - **macOS:** trascina IPAForge nel Cestino;
  - **Linux:** rimuovi l'AppImage o il pacchetto.
- **I tuoi account salvati** sono conservati nel portachiavi di sistema. Esci da ciascuno in **Gestisci → Account** prima di disinstallare, se vuoi eliminarli.

## Problemi?

- [Dispositivo](../../device.md) spiega gli errori del dispositivo e [Account Apple](../../apple-account.md) quelli di accesso. Ogni messaggio di errore riporta il suo codice.
- Sei ancora bloccato? [Apri una issue](https://github.com/IPAForge/ipaforge/issues/new/choose) con il codice dell'errore. **Non pubblicare mai** la password del tuo Apple ID, i codici di verifica, i file di associazione, i certificati o l'UDID del dispositivo.
