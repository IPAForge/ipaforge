[← Retour au README](../../../README.md) · [Prise en main →](../../getting-started.md)

# Installer IPAForge

> **IPAForge est en alpha.** Les premières versions de test sont sur la **[page des Releases](https://github.com/IPAForge/ipaforge/releases)**, publiées comme préversions. Elles fonctionnent, mais attends-toi à des aspérités, et [signale](#problems) ce qui ne va pas.

## Téléchargement

Télécharge IPAForge depuis la **[page des Releases](https://github.com/IPAForge/ipaforge/releases)**, et uniquement de là. Chaque version indique les sommes de contrôle SHA-256 de ses fichiers dans `SHA256SUMS.txt`.

| Ton ordinateur | Fichier |
|---|---|
| **Mac avec puce Apple** (M1 et suivantes) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac avec processeur Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64 ; fonctionne aussi sur Windows on Arm) | `IPAForge-<version>-win-x64.exe`, ou `.msi` pour les installations gérées |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` fonctionne partout ; `.deb` et `.rpm` s'intègrent à ton gestionnaire de paquets |

Les fichiers `.zip`, `.blockmap` et `latest*.yml` servent aux mises à jour automatiques ; tu n'en as pas besoin.

### Vérifier un téléchargement

Chaque fichier est accompagné d'une signature, `<file>.sigstore.json`, produite par le workflow de publication avec son identité GitHub : elle prouve que le fichier a été construit par le workflow de ce dépôt à partir du tag de la version, et qu'il n'a pas changé depuis. Avec [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) :

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Les versions jusqu'à 0.1.0-alpha.4 ont été publiées avant le déplacement du dépôt vers l'organisation IPAForge : pour celles-ci, l'identité commence par `https://github.com/SirReaDy/ipaforge/`.

L'app macOS elle-même est signée avec le certificat propre à IPAForge. Pour vérifier l'app que tu as installée :

```sh
codesign -d -r- /Applications/IPAForge.app
```

Elle doit afficher exactement :

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(L'empreinte SHA-256 du certificat est `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Aucune de ces deux vérifications ne remplace la notarisation d'Apple : ton système te demande donc une confirmation avant la première ouverture (voir ci-dessous).

### Ouvrir IPAForge pour la première fois

IPAForge n'est pas encore notarisé par Apple ni signé avec un certificat Windows : ton système te demande donc une confirmation une fois avant d'ouvrir un nouveau téléchargement.

**macOS**

1. Ouvre le DMG et fais glisser **IPAForge** dans **Applications**.
2. Ouvre IPAForge. macOS affiche *« IPAForge » n'a pas été ouvert* parce qu'Apple ne peut pas le vérifier. Clique sur **Terminé** (et non sur *Placer dans la corbeille*).
3. Ouvre **Réglages Système › Confidentialité et sécurité** et fais défiler jusqu'à **Sécurité**. À côté de *« IPAForge » a été bloqué pour protéger ton Mac*, clique sur **Ouvrir quand même**, puis confirme avec ton mot de passe ou Touch ID.
4. IPAForge s'ouvre, et ensuite il s'ouvre normalement. Chaque nouvelle version que tu télécharges demande de nouveau une confirmation.

Depuis le Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` permet de sauter les étapes 2 et 3.

**Le trousseau.** La première fois que tu te connectes, macOS demande si IPAForge peut utiliser *IPAForge Safe Storage*, l'élément de trousseau qui lui est propre et qui protège tes identifiants Apple ID enregistrés (Chrome, VS Code et Slack gardent les leurs de la même façon). Clique sur **Toujours autoriser**. Chaque version d'IPAForge est signée avec le même certificat IPAForge, donc les mises à jour ne redemandent rien. Avec **Refuser**, IPAForge fonctionne quand même, mais ne garde les Apple ID que jusqu'à sa fermeture, et **Comptes** l'indique.

**Windows.** SmartScreen indique qu'il a protégé ton PC : clique sur **Informations complémentaires › Exécuter quand même**.

**Linux** ne vérifie pas les signatures ; rends l'AppImage exécutable (voir ci-dessous).

À partir de 0.1.0-alpha.4, IPAForge se met à jour tout seul : voir [Mises à jour et désinstallation](#updating-and-uninstalling).

## Avant de commencer

1. **Un Apple ID.** Un compte gratuit suffit. Utilise un compte dont la double authentification peut afficher un code sur un appareil Apple (iPhone, iPad ou Mac). Apple refuse actuellement la vérification par SMS seul pour les apps tierces.
2. **Ton iPhone ou iPad, sous iOS 15 ou plus récent, avec un code verrouillé défini**, et un câble USB qui transmet les données.
3. **Ce dont ton ordinateur a besoin pour communiquer avec l'appareil :**

| Système | Ce qu'il te faut |
|---|---|
| **Windows** | **Appareils Apple** depuis le Microsoft Store (ou iTunes depuis apple.com), qui installe l'Apple Mobile Device Service |
| **macOS** | Rien de plus |
| **Linux** | `usbmuxd`, par ex. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd` ; il démarre dès qu'un appareil est branché |

**Wi-Fi :** une fois qu'un appareil a été connecté par câble, IPAForge peut installer dessus par Wi-Fi sur le même réseau, même sans usbmuxd en cours d'exécution. Sur macOS, autorise **IPAForge** à trouver les appareils sur ton réseau local quand on te le demande (Réglages Système › Confidentialité et sécurité › Réseau local). Sous Windows, autorise IPAForge dans le pare-feu si on te le demande.

## Installation

### Windows
1. Lance `IPAForge-<version>-win-x64.exe` et suis l'installateur (la première fois, **Informations complémentaires › Exécuter quand même**).
2. Démarre IPAForge depuis le menu Démarrer.

### macOS
1. Ouvre `IPAForge-<version>-mac-<arch>.dmg` et fais glisser **IPAForge** dans **Applications**.
2. Démarre-le depuis Applications (la première fois, autorise-le comme décrit plus haut).

### Linux
- **AppImage :** `chmod +x IPAForge-<version>-linux-*.AppImage`, puis lance-le.
- **Debian/Ubuntu :** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE :** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Premier lancement

Commence par **Installer** : l'écran indique ce qu'il faut régler en premier, une chose à la fois (une configuration guidée du premier lancement arrivera dans une prochaine version) :

1. **Connecte ton appareil** et touche **Faire confiance** dessus. Déverrouille-le d'abord.
2. **Mode développeur** (iOS 16 et suivants) : IPAForge fait apparaître le réglage dans **Réglages › Confidentialité et sécurité**. Active-le, et l'appareil redémarre.
3. **Connecte-toi avec ton Apple ID** et saisis le code affiché sur ton appareil de confiance.
4. **Choisis ton équipe**, si ton Apple ID en compte plusieurs.
5. **Choisis ce qu'il faut installer :** SideStore, LiveContainer + SideStore, ou tes propres fichiers `.ipa`.

Après l'installation de SideStore :
- **Fais confiance au profil développeur :** **Réglages › Général › VPN et gestion de l'appareil**.
- **Installe LocalDevVPN** depuis l'App Store ; SideStore l'utilise pour actualiser les apps.
- Ouvre SideStore et connecte-toi.

IPAForge place automatiquement le fichier d'appairage et le certificat dont SideStore a besoin.

## Mises à jour et désinstallation

- **Mises à jour :** IPAForge cherche une nouvelle version à chaque ouverture.
  - **L'app macOS, le `.exe` Windows et l'AppImage se mettent à jour d'eux-mêmes.** Pendant que la nouvelle version se télécharge et s'installe, IPAForge affiche l'avancement, puis se rouvre tout seul, et **Nouveautés** indique ce qui a changé. Hors ligne, il s'ouvre tel quel et revérifie la fois suivante. Si le téléchargement échoue, tu peux **Réessayer**, ouvrir la page de la version, ou continuer pour l'instant avec la version que tu as.
  - **Les paquets `.msi`, `.deb` et `.rpm` ne peuvent pas se mettre à jour seuls.** IPAForge indique qu'une nouvelle version est disponible et nomme le fichier à télécharger. Installe-le par-dessus la version actuelle : tes Apple ID, tes apps et tes réglages sont conservés.
  - **Chaque mise à jour est vérifiée avant d'être installée.** Son fichier doit porter la signature Sigstore que le workflow de publication d'IPAForge a produite pour cette version. Un fichier modifié après la publication, ou non publié par ce workflow, est refusé.
  - **Nouveautés**, en bas de la barre latérale, liste les changements de chaque version. Les notes de version sont en anglais.
- **Proxys d'entreprise et tes propres serveurs :** IPAForge fait confiance aux certificats auxquels ton système fait confiance, en plus des siens. Si ton entreprise inspecte le HTTPS, ou si tu exploites un serveur anisette avec ta propre autorité de certification, ajoute son certificat au magasin du système (Trousseau d'accès sur macOS, le gestionnaire de certificats sous Windows, `/usr/local/share/ca-certificates` sous Linux).
- **Désinstallation :**
  - **Windows :** Paramètres › Applications ;
  - **macOS :** fais glisser IPAForge vers la Corbeille ;
  - **Linux :** supprime l'AppImage ou le paquet.
- **Tes comptes enregistrés** sont conservés dans le trousseau du système. Déconnecte-les dans **Gérer → Comptes** avant de désinstaller si tu veux qu'ils disparaissent.

## Un problème ?

- [Appareil](../../device.md) explique les erreurs d'appareil, et [Compte Apple](../../apple-account.md) explique les erreurs de connexion. Chaque message d'erreur indique son code.
- Toujours bloqué ? [Ouvre un ticket](https://github.com/IPAForge/ipaforge/issues/new/choose) avec le code d'erreur. **Ne publie jamais** le mot de passe de ton Apple ID, des codes de vérification, des fichiers d'appairage, des certificats ou l'UDID de ton appareil.
