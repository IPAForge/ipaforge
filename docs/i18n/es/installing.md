[← Volver al README](../../../README.md) · [Primeros pasos →](../../getting-started.md)

# Instalar IPAForge

> **IPAForge está en alfa.** Las primeras versiones de prueba están en la **[página de Releases](https://github.com/IPAForge/ipaforge/releases)** como versiones preliminares. Funcionan, pero cuenta con algunos fallos, y [informa](#problems) de lo que falle.

## Descarga

Descarga IPAForge desde la **[página de Releases](https://github.com/IPAForge/ipaforge/releases)**, y solo desde allí. Cada versión incluye las sumas de comprobación SHA-256 de sus archivos en `SHA256SUMS.txt`.

| Tu ordenador | Archivo |
|---|---|
| **Mac con Apple silicon** (M1 y posteriores) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac con Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; también funciona en Windows on Arm) | `IPAForge-<version>-win-x64.exe`, o `.msi` para instalaciones gestionadas |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` funciona en cualquier distribución; `.deb` y `.rpm` se integran con tu gestor de paquetes |

Los archivos `.zip`, `.blockmap` y `latest*.yml` sirven para las actualizaciones automáticas; no los necesitas.

### Comprobar una descarga

Cada archivo tiene junto a él una firma, `<file>.sigstore.json`, creada por el flujo de trabajo de la versión con su identidad de GitHub: demuestra que el archivo lo compiló el flujo de trabajo de este repositorio a partir de la etiqueta de la versión y que no ha cambiado desde entonces. Con [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Las versiones hasta la 0.1.0-alpha.4 se hicieron antes de que el repositorio pasara a la organización IPAForge: en ellas, la identidad empieza por `https://github.com/SirReaDy/ipaforge/`.

La propia app de macOS está firmada con el certificado de IPAForge. Para comprobar la app que instalaste:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Debe mostrar exactamente:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(La huella SHA-256 del certificado es `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Ninguna de las dos comprobaciones sustituye a la notarización de Apple, así que tu sistema seguirá preguntando antes de la primera apertura (más abajo).

### Abrir IPAForge por primera vez

IPAForge aún no está notarizado por Apple ni firmado con un certificado de Windows, por lo que tu sistema pregunta una vez antes de abrir una descarga nueva.

**macOS**

1. Abre el DMG y arrastra **IPAForge** a **Aplicaciones**.
2. Abre IPAForge. macOS dice *“IPAForge” no se ha abierto* porque Apple no puede comprobarlo. Haz clic en **Aceptar** (no en *Mover a la papelera*).
3. Abre **Ajustes del Sistema › Privacidad y seguridad** y baja hasta **Seguridad**. Junto a *Se ha bloqueado “IPAForge” para proteger el Mac*, haz clic en **Abrir igualmente** y confirma con tu contraseña o Touch ID.
4. IPAForge se abre y, a partir de entonces, se abre con normalidad. Cada versión nueva que descargues vuelve a preguntar una vez.

Desde Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` te ahorra los pasos 2 y 3.

**El llavero.** La primera vez que inicies sesión, macOS preguntará si IPAForge puede usar *IPAForge Safe Storage*, el elemento del llavero propio que protege tus Apple ID guardados (Chrome, VS Code y Slack guardan los suyos del mismo modo). Haz clic en **Permitir siempre**. Todas las versiones de IPAForge se firman con el mismo certificado de IPAForge, así que las actualizaciones no vuelven a preguntar. Con **Denegar**, IPAForge sigue funcionando pero conserva los Apple ID solo hasta que se cierra, y **Cuentas** lo indica.

**Windows.** SmartScreen dice que ha protegido tu PC: haz clic en **Más información › Ejecutar de todas formas**.

**Linux** no comprueba las firmas; haz el AppImage ejecutable (más abajo).

Desde la 0.1.0-alpha.4, IPAForge se actualiza solo: consulta [Actualizar y desinstalar](#updating-and-uninstalling).

## Antes de empezar

1. **Un Apple ID.** Sirve una cuenta gratuita. Usa una cuenta cuya verificación en dos pasos pueda mostrar un código en un dispositivo Apple (iPhone, iPad o Mac). Apple rechaza por ahora la verificación solo por SMS en apps de terceros.
2. **Tu iPhone o iPad, con iOS 15 o posterior y un código de acceso establecido**, y un cable USB que transmita datos.
3. **Lo que necesita tu ordenador para comunicarse con el dispositivo:**

| Sistema | Qué necesitas |
|---|---|
| **Windows** | **Apple Devices** de la Microsoft Store (o iTunes de apple.com), que instala el servicio Apple Mobile Device Service |
| **macOS** | Nada adicional |
| **Linux** | `usbmuxd`, p. ej. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; se inicia al conectar un dispositivo |

**Wi-Fi:** una vez que un dispositivo se ha conectado por cable, IPAForge puede instalar en él por Wi-Fi dentro de la misma red, incluso sin que usbmuxd esté en marcha. En macOS, permite que **IPAForge** encuentre dispositivos en tu red local cuando se te pida (Ajustes del Sistema › Privacidad y seguridad › Red local). En Windows, permite IPAForge en el firewall si se te pide.

## Instalar

### Windows
1. Ejecuta `IPAForge-<version>-win-x64.exe` y sigue el instalador (la primera vez, **Más información › Ejecutar de todas formas**).
2. Inicia IPAForge desde el menú Inicio.

### macOS
1. Abre `IPAForge-<version>-mac-<arch>.dmg` y arrastra **IPAForge** a **Aplicaciones**.
2. Inícialo desde Aplicaciones (la primera vez, permítelo como se describe arriba).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage` y luego ejecútalo.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Primer uso

Empieza en **Instalar**: te dice qué arreglar primero, una cosa cada vez (una configuración guiada del primer uso llegará en una versión posterior):

1. **Conecta tu dispositivo** y toca **Confiar** en él. Desbloquéalo antes.
2. **Modo desarrollador** (iOS 16 y posteriores): IPAForge hace que aparezca el interruptor en **Ajustes › Privacidad y seguridad**. Actívalo y el dispositivo se reiniciará.
3. **Inicia sesión con tu Apple ID** e introduce el código que aparece en tu dispositivo de confianza.
4. **Elige tu equipo**, si tu Apple ID tiene más de uno.
5. **Elige qué instalar:** SideStore, LiveContainer + SideStore o tus propios archivos `.ipa`.

Después de instalar SideStore:
- **Confía en el perfil de desarrollador:** **Ajustes › General › VPN y gestión de dispositivos**.
- **Instala LocalDevVPN** desde la App Store; SideStore lo usa para renovar las apps.
- Abre SideStore e inicia sesión.

IPAForge coloca automáticamente el archivo de emparejamiento y el certificado que SideStore necesita.

## Actualizar y desinstalar

- **Actualizaciones:** IPAForge busca una versión nueva cada vez que se abre.
  - **La app de macOS, el `.exe` de Windows y el AppImage se actualizan solos.** Mientras la nueva versión se descarga e instala, IPAForge muestra cómo avanza, luego se abre de nuevo por sí mismo y **Novedades** indica qué ha cambiado. Si no hay conexión, se abre tal cual y vuelve a comprobar la próxima vez. Si la descarga falla, puedes **Intentar de nuevo**, abrir la página de la versión o seguir de momento con la versión que tienes.
  - **Los paquetes `.msi`, `.deb` y `.rpm` no pueden actualizarse solos.** IPAForge avisa de que hay una versión nueva e indica el archivo que debes descargar. Instálalo sobre el que tienes: tus Apple ID, apps y ajustes se conservan.
  - **Cada actualización se comprueba antes de instalarse.** Su archivo debe llevar la firma Sigstore que el flujo de trabajo de versiones de IPAForge creó para esa versión. Se rechaza un archivo modificado después de la versión o no publicado por él.
  - **Novedades**, al pie de la barra lateral, enumera los cambios de cada versión. Las notas de versión están en inglés.
- **Proxies de empresa y tus propios servidores:** IPAForge confía en los certificados en los que confía tu sistema, además de los suyos. Si tu empresa inspecciona el HTTPS, o ejecutas un servidor anisette con tu propia autoridad de certificación, añade su certificado al almacén del sistema (Acceso a Llaveros en macOS, el administrador de certificados en Windows, `/usr/local/share/ca-certificates` en Linux).
- **Desinstalar:**
  - **Windows:** Configuración › Aplicaciones;
  - **macOS:** arrastra IPAForge a la papelera;
  - **Linux:** elimina el AppImage o el paquete.
- **Tus cuentas guardadas** se conservan en el llavero del sistema. Cierra su sesión en **Gestionar → Cuentas** antes de desinstalar si quieres que desaparezcan.

## ¿Problemas?

- [Dispositivo](../../device.md) explica los errores de dispositivo y [Cuenta de Apple](../../apple-account.md) explica los errores de inicio de sesión. Cada mensaje de error indica su código.
- ¿Sigues atascado? [Abre una incidencia](https://github.com/IPAForge/ipaforge/issues/new/choose) con el código de error. **No publiques nunca** la contraseña de tu Apple ID, códigos de verificación, archivos de emparejamiento, certificados ni el UDID del dispositivo.
