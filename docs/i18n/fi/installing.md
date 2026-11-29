[← Takaisin README:hen](../../../README.md) · [Aloitusopas →](../../getting-started.md)

# IPAForgen asentaminen

> **IPAForge on alfavaiheessa.** Ensimmäiset testiversiot ovat **[Releases-sivulla](https://github.com/IPAForge/ipaforge/releases)** esijulkaisuina. Ne toimivat, mutta odota karheuksia, ja [ilmoita](#problems), mikä menee rikki.

## Lataaminen

Lataa IPAForge **[Releases-sivulta](https://github.com/IPAForge/ipaforge/releases)**, äläkä mistään muualta. Jokaisen julkaisun tiedostojen SHA-256-tarkistussummat ovat tiedostossa `SHA256SUMS.txt`.

| Tietokoneesi | Tiedosto |
|---|---|
| **Mac, jossa Apple-siru** (M1 ja uudemmat) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac, jossa Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; toimii myös Windows on Armilla) | `IPAForge-<version>-win-x64.exe` tai `.msi` hallittuihin asennuksiin |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` toimii kaikkialla; `.deb` ja `.rpm` liittyvät pakettienhallintaan |

Tiedostot `.zip`, `.blockmap` ja `latest*.yml` on tarkoitettu automaattisiin päivityksiin; niitä et tarvitse.

### Latauksen tarkistaminen

Jokaisen tiedoston vieressä on allekirjoitus, `<file>.sigstore.json`, jonka julkaisutyönkulku on tehnyt GitHub-identiteetillään: se todistaa, että tämän repositorion työnkulku on rakentanut tiedoston julkaisutunnisteesta ja ettei tiedosto ole muuttunut sen jälkeen. [cosignilla](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Versiot 0.1.0-alpha.4 asti tehtiin ennen kuin repositorio siirtyi IPAForge-organisaatioon: niiden identiteetti alkaa osoitteella `https://github.com/SirReaDy/ipaforge/`.

macOS-sovellus itse on allekirjoitettu IPAForgen omalla varmenteella. Asentamasi sovelluksen tarkistaminen:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Sen on tulostettava täsmälleen:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(Varmenteen SHA-256-sormenjälki on `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Kumpikaan tarkistus ei korvaa Applen notarisointia, joten järjestelmä kysyy silti ennen ensimmäistä avaamista (alla).

### IPAForgen avaaminen ensimmäisen kerran

IPAForgea ei ole vielä notarisoitu Applella eikä allekirjoitettu Windows-varmenteella, joten järjestelmä kysyy kerran ennen kuin avaa uuden latauksen.

**macOS**

1. Avaa DMG ja vedä **IPAForge** kohtaan **Apit** (Applications).
2. Avaa IPAForge. macOS sanoo *"IPAForge" ei avattu*, koska Apple ei voi tarkistaa sitä. Napsauta **Valmis** (ei *Siirrä roskakoriin*).
3. Avaa **Järjestelmäasetukset › Yksityisyys ja turvallisuus** ja vieritä kohtaan **Turvallisuus**. Kohdan *"IPAForge" estettiin Macin suojaamiseksi* vieressä napsauta **Avaa silti** ja vahvista salasanalla tai Touch ID:llä.
4. IPAForge avautuu, ja siitä lähtien se avautuu normaalisti. Jokainen uusi lataamasi versio kysyy kerran uudelleen.

Terminaalista `xattr -dr com.apple.quarantine /Applications/IPAForge.app` ohittaa vaiheet 2 ja 3.

**Avainnippu.** Kun kirjaudut sisään ensimmäisen kerran, macOS kysyy, saako IPAForge käyttää kohdetta *IPAForge Safe Storage*, omaa avainnipun kohdettaan, joka suojaa tallennetut Apple ID:si (Chrome, VS Code ja Slack säilyttävät omansa samalla tavalla). Napsauta **Salli aina**. Jokainen IPAForge-julkaisu on allekirjoitettu samalla IPAForge-varmenteella, joten päivitykset eivät kysy uudelleen. Valinnalla **Älä salli** IPAForge toimii silti, mutta pitää Apple ID:t vain siihen asti, kun se suljetaan, ja **Tilit** kertoo sen.

**Windows.** SmartScreen kertoo suojanneensa tietokoneesi: napsauta **Lisätietoja › Suorita silti**.

**Linux** ei tarkista allekirjoituksia; tee AppImagesta suoritettava (alla).

Versiosta 0.1.0-alpha.4 alkaen IPAForge päivittää itsensä: katso [Päivittäminen ja poistaminen](#updating-and-uninstalling).

## Ennen kuin aloitat

1. **Apple ID.** Ilmainen tili käy. Käytä tiliä, jonka kaksivaiheinen tunnistus voi näyttää koodin Apple-laitteella (iPhone, iPad tai Mac). Apple kieltäytyy tällä hetkellä pelkästä tekstiviestivahvistuksesta kolmannen osapuolen sovelluksille.
2. **iPhone tai iPad, jossa on iOS 15 tai uudempi ja jossa on asetettu pääsykoodi**, sekä USB-kaapeli, joka siirtää dataa.
3. **Mitä tietokoneesi tarvitsee keskustellakseen laitteen kanssa:**

| Järjestelmä | Mitä tarvitset |
|---|---|
| **Windows** | **Apple Devices** Microsoft Storesta (tai iTunes osoitteesta apple.com), joka asentaa Apple Mobile Device Servicen |
| **macOS** | Ei mitään ylimääräistä |
| **Linux** | `usbmuxd`, esim. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; se käynnistyy, kun laite liitetään |

**Wi-Fi:** kun laite on kerran liitetty kaapelilla, IPAForge voi asentaa sille Wi-Fi-yhteyden kautta samassa verkossa, myös ilman että usbmuxd on käynnissä. macOS:ssä salli **IPAForgen** löytää laitteita paikallisverkossa, kun sitä kysytään (Järjestelmäasetukset › Yksityisyys ja turvallisuus › Paikallisverkko). Windowsissa salli IPAForge palomuurin läpi, jos sitä kysytään.

## Asentaminen

### Windows
1. Suorita `IPAForge-<version>-win-x64.exe` ja seuraa asennusohjelmaa (ensimmäisellä kerralla **Lisätietoja › Suorita silti**).
2. Käynnistä IPAForge Käynnistä-valikosta.

### macOS
1. Avaa `IPAForge-<version>-mac-<arch>.dmg` ja vedä **IPAForge** kohtaan **Apit** (Applications).
2. Käynnistä se Apit-kansiosta (ensimmäisellä kerralla salli se edellä kuvatulla tavalla).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, ja suorita se sitten.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Ensimmäinen käynnistys

Aloita kohdasta **Asenna**: se kertoo, mikä pitää korjata ensin, yksi asia kerrallaan (opastettu ensimmäisen käynnistyksen asennus tulee myöhemmässä julkaisussa):

1. **Yhdistä laitteesi** ja napauta siinä **Luota**. Avaa laitteen lukitus ensin.
2. **Kehittäjätila** (iOS 16 ja uudempi): IPAForge saa kytkimen näkymään kohdassa **Asetukset › Yksityisyys ja turvallisuus**. Kytke se päälle, ja laite käynnistyy uudelleen.
3. **Kirjaudu sisään Apple ID:llä** ja anna luotetulla laitteellasi näkyvä koodi.
4. **Valitse tiimisi**, jos Apple ID:llä on useampi.
5. **Valitse, mitä asennetaan:** SideStore, LiveContainer + SideStore tai omat `.ipa`-tiedostosi.

SideStoren asentamisen jälkeen:
- **Luota kehittäjäprofiiliin:** **Asetukset › Yleiset › VPN ja laitehallinta**.
- **Asenna LocalDevVPN** App Storesta; SideStore käyttää sitä sovellusten päivittämiseen.
- Avaa SideStore ja kirjaudu sisään.

IPAForge sijoittaa SideStoren tarvitseman pariliitostiedoston ja varmenteen automaattisesti.

## Päivittäminen ja poistaminen

- **Päivitykset:** IPAForge tarkistaa uuden version aina avautuessaan.
  - **macOS-sovellus, Windowsin `.exe` ja AppImage päivittävät itsensä.** Kun uusi versio latautuu ja asentuu, IPAForge näyttää edistymisen, avautuu sitten itsestään uudelleen, ja **Mitä uutta** kertoo, mikä muuttui. Jos laite on offline-tilassa, se avautuu sellaisenaan ja tarkistaa uudelleen ensi kerralla. Jos lataus epäonnistuu, voit **Yrittää uudelleen**, avata julkaisusivun tai käyttää toistaiseksi nykyistä versiota.
  - **`.msi`-, `.deb`- ja `.rpm`-paketit eivät voi päivittää itseään.** IPAForge kertoo, että uusi versio on ilmestynyt, ja nimeää ladattavan tiedoston. Asenna se nykyisen päälle: Apple ID:si, sovelluksesi ja asetuksesi säilyvät.
  - **Jokainen päivitys tarkistetaan ennen asennusta.** Sen tiedoston on kannettava Sigstore-allekirjoitus, jonka IPAForgen julkaisutyönkulku teki kyseiselle versiolle. Julkaisun jälkeen muutettu tai muualla kuin sen kautta julkaistu tiedosto hylätään.
  - **Mitä uutta** sivupalkin alareunassa listaa jokaisen version muutokset. Julkaisutiedot ovat englanniksi.
- **Yritysten välityspalvelimet ja omat palvelimesi:** IPAForge luottaa niihin varmenteisiin, joihin järjestelmäsi luottaa, sekä omiinsa. Jos yrityksesi tarkastaa HTTPS-liikennettä tai ajat anisette-palvelinta omalla varmenteen myöntäjälläsi, lisää sen varmenne järjestelmän varmennevarastoon (Avainnipun hallinta macOS:ssä, varmenteiden hallinta Windowsissa, `/usr/local/share/ca-certificates` Linuxissa).
- **Poistaminen:**
  - **Windows:** Asetukset › Sovellukset;
  - **macOS:** vedä IPAForge roskakoriin;
  - **Linux:** poista AppImage tai paketti.
- **Tallennetut tilisi** säilytetään järjestelmän avainnipussa. Kirjaa ne ulos kohdassa **Hallinta → Tilit** ennen poistamista, jos haluat niiden häviävän.

## Ongelmia?

- [Laite](../../device.md) selittää laitevirheet ja [Apple-tili](../../apple-account.md) kirjautumisvirheet. Jokainen virheilmoitus nimeää koodinsa.
- Yhä jumissa? [Avaa issue](https://github.com/IPAForge/ipaforge/issues/new/choose) virhekoodin kanssa. **Älä koskaan julkaise** Apple ID:si salasanaa, vahvistuskoodeja, pariliitostiedostoja, varmenteita tai laitteesi UDID:tä.
