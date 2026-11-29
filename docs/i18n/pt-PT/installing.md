[← Voltar ao README](../../../README.md) · [Primeiros passos →](../../getting-started.md)

# Instalar o IPAForge

> **O IPAForge está em alfa.** As primeiras versões de teste estão na **[página de Releases](https://github.com/IPAForge/ipaforge/releases)**, como pré-lançamentos. Funcionam, mas conta com arestas por limar e [comunica](#problems) o que correr mal.

## Transferir

Obtém o IPAForge na **[página de Releases](https://github.com/IPAForge/ipaforge/releases)**, e só aí. Cada versão lista as somas de verificação SHA-256 dos seus ficheiros em `SHA256SUMS.txt`.

| O teu computador | Ficheiro |
|---|---|
| **Mac com Apple silicon** (M1 e posteriores) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac com Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; também funciona no Windows on Arm) | `IPAForge-<version>-win-x64.exe`, ou `.msi` para instalações geridas |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` funciona em qualquer lado; `.deb` e `.rpm` integram-se no teu gestor de pacotes |

Os ficheiros `.zip`, `.blockmap` e `latest*.yml` servem para as atualizações automáticas; não precisas deles.

### Verificar uma transferência

Cada ficheiro tem uma assinatura ao lado, `<file>.sigstore.json`, criada pelo fluxo de trabalho de lançamento com a sua identidade do GitHub: prova que o ficheiro foi compilado pelo fluxo de trabalho deste repositório a partir da etiqueta da versão e que não foi alterado desde então. Com o [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

As versões até à 0.1.0-alpha.4 foram feitas antes de o repositório passar para a organização IPAForge: nessas, a identidade começa por `https://github.com/SirReaDy/ipaforge/`.

A própria app para macOS é assinada com o certificado do IPAForge. Para verificar a app que instalaste:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Tem de mostrar exatamente:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(A impressão digital SHA-256 do certificado é `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Nenhuma destas verificações substitui a notarização da Apple, por isso o sistema continua a perguntar antes da primeira abertura (abaixo).

### Abrir o IPAForge pela primeira vez

O IPAForge ainda não está notarizado pela Apple nem assinado com um certificado do Windows, por isso o sistema pergunta uma vez antes de abrir uma nova transferência.

**macOS**

1. Abre o DMG e arrasta o **IPAForge** para **Aplicações**.
2. Abre o IPAForge. O macOS diz *Não foi possível abrir "IPAForge"* porque a Apple não o consegue verificar. Clica em **Concluído** (não em *Mover para o Lixo*).
3. Abre **Definições do Sistema › Privacidade e Segurança** e desce até **Segurança**. Junto a *"IPAForge" foi bloqueado para proteger o Mac*, clica em **Abrir Mesmo Assim** e confirma com a tua palavra-passe ou com o Touch ID.
4. O IPAForge abre e, a partir daí, abre normalmente. Cada nova versão que transferires pergunta mais uma vez.

No Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` dispensa os passos 2 e 3.

**A chave de acesso.** Da primeira vez que iniciares sessão, o macOS pergunta se o IPAForge pode usar *IPAForge Safe Storage*, o item próprio da chave de acesso que protege os teus Apple IDs guardados (o Chrome, o VS Code e o Slack guardam os deles da mesma forma). Clica em **Permitir Sempre**. Todas as versões do IPAForge são assinadas com o mesmo certificado do IPAForge, por isso as atualizações não voltam a perguntar. Com **Recusar**, o IPAForge continua a funcionar, mas só mantém os Apple IDs até fechar, e **Contas** avisa disso.

**Windows.** O SmartScreen diz que protegeu o PC: clica em **Mais informações › Executar mesmo assim**.

**Linux** não verifica assinaturas; torna o AppImage executável (abaixo).

A partir da 0.1.0-alpha.4, o IPAForge atualiza-se sozinho: vê [Atualizar e desinstalar](#updating-and-uninstalling).

## Antes de começar

1. **Um Apple ID.** Uma conta gratuita serve. Usa uma conta cuja verificação em dois passos consiga mostrar um código num dispositivo Apple (iPhone, iPad ou Mac). Neste momento, a Apple recusa a verificação apenas por SMS para apps de terceiros.
2. **O teu iPhone ou iPad, com iOS 15 ou posterior e com um código definido**, e um cabo USB que transporte dados.
3. **O que o teu computador precisa para falar com o dispositivo:**

| Sistema | O que precisas |
|---|---|
| **Windows** | **Dispositivos Apple** da Microsoft Store (ou o iTunes de apple.com), que instala o Apple Mobile Device Service |
| **macOS** | Nada de extra |
| **Linux** | `usbmuxd`, p. ex. `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; arranca quando um dispositivo é ligado |

**Wi-Fi:** depois de um dispositivo ter sido ligado por cabo, o IPAForge pode instalar nele por Wi-Fi, na mesma rede, mesmo sem o usbmuxd em execução. No macOS, permite que o **IPAForge** encontre dispositivos na tua rede local quando for pedido (Definições do Sistema › Privacidade e Segurança › Rede Local). No Windows, permite o IPAForge na firewall, se for pedido.

## Instalar

### Windows
1. Executa `IPAForge-<version>-win-x64.exe` e segue o instalador (da primeira vez, **Mais informações › Executar mesmo assim**).
2. Inicia o IPAForge a partir do menu Iniciar.

### macOS
1. Abre `IPAForge-<version>-mac-<arch>.dmg` e arrasta o **IPAForge** para **Aplicações**.
2. Inicia-o a partir de Aplicações (da primeira vez, permite-o como descrito acima).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage` e depois executa-o.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Primeira execução

Começa em **Instalar**: diz-te o que corrigir primeiro, uma coisa de cada vez (uma configuração guiada da primeira execução chega numa versão posterior):

1. **Liga o teu dispositivo** e toca em **Confiar** nele. Desbloqueia-o primeiro.
2. **Modo de programador** (iOS 16 e posterior): o IPAForge faz o interruptor aparecer em **Definições › Privacidade e Segurança**. Ativa-o e o dispositivo reinicia.
3. **Inicia sessão com o teu Apple ID** e introduz o código mostrado no teu dispositivo de confiança.
4. **Escolhe a tua equipa**, se o teu Apple ID tiver mais do que uma.
5. **Escolhe o que instalar:** SideStore, LiveContainer + SideStore, ou os teus próprios ficheiros `.ipa`.

Depois de instalar o SideStore:
- **Confia no perfil de programador:** **Definições › Geral › VPN e Gestão de Dispositivos**.
- **Instala o LocalDevVPN** a partir da App Store; o SideStore usa-o para renovar as apps.
- Abre o SideStore e inicia sessão.

O IPAForge coloca automaticamente o ficheiro de emparelhamento e o certificado de que o SideStore precisa.

## Atualizar e desinstalar

- **Atualizações:** o IPAForge procura uma nova versão sempre que abre.
  - **A app para macOS, o `.exe` do Windows e o AppImage atualizam-se sozinhos.** Enquanto a nova versão é transferida e instalada, o IPAForge mostra o progresso, depois volta a abrir sozinho, e **Novidades** diz o que mudou. Se estiver sem ligação, abre como está e volta a verificar da próxima vez. Se a transferência falhar, podes **Tentar novamente**, abrir a página da versão ou usar por agora a versão que tens.
  - **Os pacotes `.msi`, `.deb` e `.rpm` não se conseguem atualizar sozinhos.** O IPAForge diz que há uma nova versão e indica o ficheiro a transferir. Instala-o por cima da que tens: os teus Apple IDs, apps e definições mantêm-se.
  - **Cada atualização é verificada antes de ser instalada.** O seu ficheiro tem de levar a assinatura Sigstore que o fluxo de trabalho de lançamento do IPAForge criou para essa versão. Um ficheiro alterado depois do lançamento, ou não publicado por ele, é recusado.
  - **Novidades**, no fundo da barra lateral, lista as alterações de todas as versões. As notas de lançamento estão em inglês.
- **Proxies de empresa e os teus próprios servidores:** o IPAForge confia nos certificados em que o teu sistema confia, além dos seus. Se a tua empresa inspeciona o HTTPS, ou geres um servidor anisette com a tua própria autoridade de certificação, adiciona o respetivo certificado ao repositório do sistema (Acesso às Chaves no macOS, o gestor de certificados no Windows, `/usr/local/share/ca-certificates` no Linux).
- **Desinstalar:**
  - **Windows:** Definições › Aplicações;
  - **macOS:** arrasta o IPAForge para o Lixo;
  - **Linux:** remove o AppImage ou o pacote.
- **As tuas contas guardadas** ficam na chave de acesso do sistema. Termina a sessão delas em **Gerir → Contas** antes de desinstalar, se as quiseres apagar.

## Problemas?

- [Dispositivo](../../device.md) explica os erros de dispositivo e [Conta Apple](../../apple-account.md) explica os erros de início de sessão. Cada mensagem de erro indica o seu código.
- Continuas bloqueado? [Abre um issue](https://github.com/IPAForge/ipaforge/issues/new/choose) com o código do erro. **Nunca publiques** a palavra-passe do teu Apple ID, códigos de verificação, ficheiros de emparelhamento, certificados ou o UDID do dispositivo.
