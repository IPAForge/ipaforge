[← Voltar ao README](../../../README.md) · [Primeiros passos →](../../getting-started.md)

# Instalando o IPAForge

> **O IPAForge está em alfa.** As primeiras versões de teste estão na **[página Releases](https://github.com/IPAForge/ipaforge/releases)** como pré-lançamentos. Elas funcionam, mas espere algumas arestas, e [relate](#problems) o que quebrar.

## Download

Baixe o IPAForge na **[página Releases](https://github.com/IPAForge/ipaforge/releases)**, e somente de lá. Cada versão lista os checksums SHA-256 dos seus arquivos em `SHA256SUMS.txt`.

| Seu computador | Arquivo |
|---|---|
| **Mac com Apple silicon** (M1 e posteriores) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac com Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; também roda no Windows on Arm) | `IPAForge-<version>-win-x64.exe`, ou `.msi` para instalações gerenciadas |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` roda em qualquer lugar; `.deb` e `.rpm` se integram ao seu gerenciador de pacotes |

Os arquivos `.zip`, `.blockmap` e `latest*.yml` servem para atualizações automáticas; você não precisa deles.

### Verificando um download

Cada arquivo tem uma assinatura ao lado, `<file>.sigstore.json`, feita pelo workflow de release com a identidade do GitHub dele: ela prova que o arquivo foi gerado pelo workflow deste repositório a partir da tag da versão e que não foi alterado desde então. Com o [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

As versões até a 0.1.0-alpha.4 foram feitas antes de o repositório ir para a organização IPAForge: nelas, a identidade começa com `https://github.com/SirReaDy/ipaforge/`.

O próprio app para macOS é assinado com o certificado do IPAForge. Para verificar o app que você instalou:

```sh
codesign -d -r- /Applications/IPAForge.app
```

Ele deve imprimir exatamente:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(A impressão digital SHA-256 do certificado é `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

Nenhuma das verificações substitui a notarização da Apple, então o sistema ainda pergunta antes da primeira abertura (abaixo).

### Abrindo o IPAForge pela primeira vez

O IPAForge ainda não é notarizado pela Apple nem assinado com um certificado do Windows, então o sistema pergunta uma vez antes de abrir um download novo.

**macOS**

1. Abra o DMG e arraste o **IPAForge** para **Applications**.
2. Abra o IPAForge. O macOS diz *"IPAForge" Not Opened* porque a Apple não consegue verificá-lo. Clique em **Done** (não em *Move to Bin*).
3. Abra **System Settings › Privacy & Security** e role até **Security**. Ao lado de *"IPAForge" was blocked to protect your Mac*, clique em **Open Anyway** e confirme com sua senha ou Touch ID.
4. O IPAForge abre e, daí em diante, abre normalmente. Cada versão nova que você baixar pergunta mais uma vez.

Pelo Terminal, `xattr -dr com.apple.quarantine /Applications/IPAForge.app` pula os passos 2 e 3.

**O chaveiro.** Na primeira vez que você entrar, o macOS pergunta se o IPAForge pode usar o *IPAForge Safe Storage*, o item de chaveiro próprio que protege seus Apple IDs salvos (Chrome, VS Code e Slack guardam os deles do mesmo jeito). Clique em **Always Allow**. Todas as versões do IPAForge são assinadas com o mesmo certificado do IPAForge, então as atualizações não perguntam de novo. Com **Deny**, o IPAForge continua funcionando, mas mantém os Apple IDs só até ser encerrado, e **Contas** avisa isso.

**Windows.** O SmartScreen diz que protegeu seu PC: clique em **More info › Run anyway**.

**Linux** não verifica assinaturas; torne o AppImage executável (abaixo).

A partir da 0.1.0-alpha.4, o IPAForge se atualiza sozinho: veja [Atualizando e desinstalando](#updating-and-uninstalling).

## Antes de começar

1. **Um Apple ID.** Uma conta gratuita funciona. Use uma conta cuja 2FA possa mostrar um código em um dispositivo Apple (iPhone, iPad ou Mac). No momento, a Apple recusa verificação somente por SMS em apps de terceiros.
2. **Seu iPhone ou iPad, com iOS 15 ou posterior e um código definido**, e um cabo USB que transmita dados.
3. **O que seu computador precisa para se comunicar com o dispositivo:**

| Sistema | O que você precisa |
|---|---|
| **Windows** | **Apple Devices**, da Microsoft Store (ou o iTunes, em apple.com), que instala o Apple Mobile Device Service |
| **macOS** | Nada além do padrão |
| **Linux** | `usbmuxd`, por exemplo `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; ele inicia quando um dispositivo é conectado |

**Wi-Fi:** depois que um dispositivo foi conectado por cabo, o IPAForge pode instalar nele por Wi-Fi na mesma rede, mesmo sem o usbmuxd em execução. No macOS, permita que o **IPAForge** encontre dispositivos na sua rede local quando perguntado (System Settings › Privacy & Security › Local Network). No Windows, permita o IPAForge pelo firewall se perguntado.

## Instalação

### Windows
1. Execute `IPAForge-<version>-win-x64.exe` e siga o instalador (na primeira vez, **More info › Run anyway**).
2. Inicie o IPAForge pelo menu Iniciar.

### macOS
1. Abra `IPAForge-<version>-mac-<arch>.dmg` e arraste o **IPAForge** para **Applications**.
2. Inicie-o a partir de Applications (na primeira vez, permita como descrito acima).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, e depois execute-o.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## Primeira execução

Comece em **Instalar**: ali está o que precisa ser resolvido primeiro, uma coisa de cada vez (uma configuração guiada de primeira execução virá em uma versão futura):

1. **Conecte seu dispositivo** e toque em **Trust** nele. Desbloqueie-o antes.
2. **Developer Mode** (iOS 16 e posterior): o IPAForge faz a chave aparecer em **Settings › Privacy & Security**. Ative-a, e o dispositivo reinicia.
3. **Entre com seu Apple ID** e digite o código exibido no seu dispositivo confiável.
4. **Escolha sua equipe**, se seu Apple ID tiver mais de uma.
5. **Escolha o que instalar:** SideStore, LiveContainer + SideStore ou seus próprios arquivos `.ipa`.

Depois de instalar o SideStore:
- **Confie no perfil do desenvolvedor:** **Settings › General › VPN & Device Management**.
- **Instale o LocalDevVPN** pela App Store; o SideStore o usa para renovar os apps.
- Abra o SideStore e entre.

O IPAForge coloca automaticamente o arquivo de pareamento (pairing) e o certificado de que o SideStore precisa.

## Atualizando e desinstalando

- **Atualizações:** o IPAForge procura uma versão nova toda vez que abre.
  - **O app para macOS, o `.exe` do Windows e o AppImage se atualizam sozinhos.** Enquanto a nova versão é baixada e instalada, o IPAForge mostra o andamento e depois reabre por conta própria, e **Novidades** diz o que mudou. Se estiver offline, ele abre como está e verifica de novo na próxima vez. Se o download falhar, você pode **Tentar novamente**, abrir a página da versão ou usar por enquanto a versão que já tem.
  - **Os pacotes `.msi`, `.deb` e `.rpm` não se atualizam sozinhos.** O IPAForge avisa que há uma versão nova e indica o arquivo a baixar. Instale-o por cima da versão atual: seus Apple IDs, apps e configurações são mantidos.
  - **Toda atualização é verificada antes de ser instalada.** O arquivo precisa ter a assinatura Sigstore que o workflow de release do IPAForge gerou para aquela versão. Um arquivo alterado depois da versão, ou não publicado por ele, é recusado.
  - **Novidades**, no rodapé da barra lateral, lista as mudanças de cada versão. As notas da versão estão em inglês.
- **Proxies corporativos e seus próprios servidores:** o IPAForge confia nos certificados em que seu sistema confia, além dos seus próprios. Se sua empresa inspeciona HTTPS, ou você executa um servidor anisette com sua própria autoridade certificadora, adicione o certificado ao repositório do sistema (Acesso às Chaves no macOS, o gerenciador de certificados no Windows, `/usr/local/share/ca-certificates` no Linux).
- **Desinstalar:**
  - **Windows:** Settings › Apps;
  - **macOS:** arraste o IPAForge para a Lixeira;
  - **Linux:** remova o AppImage ou o pacote.
- **Suas contas salvas** ficam no chaveiro do sistema. Saia delas em **Gerenciar → Contas** antes de desinstalar, se quiser que sejam removidas.

## Problemas?

- [Dispositivo](../../device.md) explica os erros de dispositivo, e [Conta Apple](../../apple-account.md) explica os erros de login. Cada mensagem de erro informa seu código.
- Ainda travado? [Abra uma issue](https://github.com/IPAForge/ipaforge/issues/new/choose) com o código do erro. **Nunca publique** a senha do Apple ID, códigos de verificação, arquivos de pareamento, certificados ou o UDID do dispositivo.
