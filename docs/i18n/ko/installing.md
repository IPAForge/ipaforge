[← README로 돌아가기](../../../README.md) · [시작하기 →](../../getting-started.md)

# IPAForge 설치하기

> **IPAForge는 알파 단계예요.** 첫 테스트 빌드는 **[Releases 페이지](https://github.com/IPAForge/ipaforge/releases)** 에 사전 릴리스로 올라와 있어요. 동작은 하지만 거친 부분이 있을 수 있으니, 문제가 생기면 [알려 주세요](#problems).

## 다운로드

IPAForge는 **[Releases 페이지](https://github.com/IPAForge/ipaforge/releases)** 에서, 그리고 오직 그곳에서만 받으세요. 각 릴리스는 파일의 SHA-256 체크섬을 `SHA256SUMS.txt`에 나열해 두었어요.

| 사용하는 컴퓨터 | 파일 |
|---|---|
| **Apple silicon Mac** (M1 이후) | `IPAForge-<version>-mac-arm64.dmg` |
| **Intel Mac** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; Windows on Arm에서도 실행돼요) | `IPAForge-<version>-win-x64.exe`, 관리형 설치는 `.msi` |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage`는 어디서나 실행돼요. `.deb`와 `.rpm`은 패키지 관리자와 연동돼요 |

`.zip`, `.blockmap`, `latest*.yml` 파일은 자동 업데이트용이라 받을 필요가 없어요.

### 다운로드 확인하기

모든 파일 옆에는 릴리스 워크플로가 자신의 GitHub 신원으로 만든 서명 `<file>.sigstore.json`이 있어요. 이 서명은 파일이 릴리스 태그에서 이 저장소의 워크플로로 빌드되었고 그 뒤로 바뀌지 않았음을 증명해요. [cosign](https://docs.sigstore.dev/cosign/system_config/installation/)으로 확인하려면:

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

0.1.0-alpha.4까지의 릴리스는 저장소가 IPAForge 조직으로 옮겨 오기 전에 만들어졌어요. 이 릴리스들의 신원은 `https://github.com/SirReaDy/ipaforge/`로 시작해요.

macOS 앱 자체는 IPAForge의 고유 인증서로 서명되어 있어요. 설치한 앱을 확인하려면:

```sh
codesign -d -r- /Applications/IPAForge.app
```

출력은 정확히 다음과 같아야 해요:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(인증서의 SHA-256 지문은 `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`예요.)

두 확인 모두 Apple의 공증(notarisation)을 대신하지는 않으므로, 처음 열 때는 시스템이 여전히 물어봐요(아래 참고).

### IPAForge를 처음 열 때

IPAForge는 아직 Apple의 공증을 받지 않았고 Windows 인증서로 서명되어 있지도 않아서, 새로 받은 파일을 열기 전에 시스템이 한 번 물어봐요.

**macOS**

1. DMG를 열고 **IPAForge**를 **응용 프로그램**으로 드래그하세요.
2. IPAForge를 여세요. Apple이 확인할 수 없어서 macOS가 *"IPAForge"이(가) 열리지 않았습니다*라고 알려 줘요. **완료**를 클릭하세요(*휴지통으로 이동*이 아니에요).
3. **시스템 설정 › 개인정보 보호 및 보안**을 열고 **보안**까지 스크롤하세요. *"IPAForge"이(가) Mac을 보호하기 위해 차단되었습니다* 옆의 **이래도 열기**를 클릭한 다음, 암호나 Touch ID로 확인하세요.
4. IPAForge가 열리고, 그다음부터는 평소처럼 열려요. 새 버전을 받을 때마다 한 번씩 다시 물어봐요.

터미널에서는 `xattr -dr com.apple.quarantine /Applications/IPAForge.app`으로 2단계와 3단계를 건너뛸 수 있어요.

**키체인.** 처음 로그인하면 IPAForge가 *IPAForge Safe Storage*를 사용해도 되는지 macOS가 물어봐요. 저장된 Apple ID를 보호하는 IPAForge 전용 키체인 항목이에요(Chrome, VS Code, Slack도 같은 방식으로 보관해요). **항상 허용**을 클릭하세요. 모든 IPAForge 릴리스는 같은 IPAForge 인증서로 서명되므로 업데이트할 때는 다시 묻지 않아요. **허용 안 함**을 선택하면 IPAForge는 계속 동작하지만 Apple ID를 종료할 때까지만 보관하고, **계정**에도 그렇게 표시돼요.

**Windows.** SmartScreen이 PC를 보호했다고 알려 줘요. **추가 정보 › 실행**을 클릭하세요.

**Linux**는 서명을 확인하지 않아요. AppImage를 실행 가능하게 만드세요(아래 참고).

0.1.0-alpha.4부터는 IPAForge가 스스로 업데이트해요. [업데이트와 제거](#updating-and-uninstalling)를 참고하세요.

## 시작하기 전에

1. **Apple ID.** 무료 계정이면 충분해요. Apple 기기(iPhone, iPad 또는 Mac)에 인증 코드를 표시할 수 있는 2단계 인증 계정을 사용하세요. Apple은 현재 서드파티 앱에 SMS만 쓰는 인증을 허용하지 않아요.
2. **iOS 15 이상이고 암호가 설정된 iPhone 또는 iPad**, 그리고 데이터 전송이 되는 USB 케이블.
3. **컴퓨터가 기기와 통신하는 데 필요한 것:**

| 시스템 | 필요한 것 |
|---|---|
| **Windows** | Microsoft Store의 **Apple Devices**(또는 apple.com의 iTunes). Apple Mobile Device Service가 함께 설치돼요 |
| **macOS** | 따로 필요한 것이 없어요 |
| **Linux** | `usbmuxd`, 예: `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`. 기기를 연결하면 시작돼요 |

**Wi-Fi:** 기기를 케이블로 한 번 연결해 두면, 같은 네트워크에서 Wi-Fi로도 IPAForge가 설치할 수 있어요. usbmuxd가 실행 중이 아니어도 돼요. macOS에서는 요청이 나오면 **IPAForge**가 로컬 네트워크의 기기를 찾도록 허용하세요(시스템 설정 › 개인정보 보호 및 보안 › 로컬 네트워크). Windows에서는 요청이 나오면 방화벽에서 IPAForge를 허용하세요.

## 설치

### Windows
1. `IPAForge-<version>-win-x64.exe`를 실행하고 설치 마법사를 따라가세요(처음에는 **추가 정보 › 실행**).
2. 시작 메뉴에서 IPAForge를 실행하세요.

### macOS
1. `IPAForge-<version>-mac-<arch>.dmg`를 열고 **IPAForge**를 **응용 프로그램**으로 드래그하세요.
2. 응용 프로그램에서 실행하세요(처음에는 위에서 설명한 대로 허용하세요).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`를 실행한 다음 앱을 실행하세요.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## 처음 실행하기

**설치**에서 시작하세요. 먼저 고칠 것을 한 번에 하나씩 알려 줘요(안내형 첫 실행 설정은 이후 릴리스에서 제공돼요):

1. **기기를 연결**하고 기기에서 **신뢰**를 탭하세요. 먼저 기기의 잠금을 해제하세요.
2. **개발자 모드**(iOS 16 이상): IPAForge가 **설정 › 개인정보 보호 및 보안**에 스위치가 나타나게 해 줘요. 켜면 기기가 다시 시작돼요.
3. **Apple ID로 로그인**하고 신뢰하는 기기에 표시된 코드를 입력하세요.
4. Apple ID에 팀이 둘 이상이면 **팀을 선택**하세요.
5. **설치할 항목을 선택**하세요: SideStore, LiveContainer + SideStore, 또는 직접 가진 `.ipa` 파일.

SideStore를 설치한 뒤에는:
- **개발자 프로파일을 신뢰하세요:** **설정 › 일반 › VPN 및 기기 관리**.
- App Store에서 **LocalDevVPN을 설치**하세요. SideStore가 앱을 갱신할 때 사용해요.
- SideStore를 열고 로그인하세요.

SideStore에 필요한 페어링 파일과 인증서는 IPAForge가 자동으로 넣어 줘요.

## 업데이트와 제거

- **업데이트:** IPAForge는 열 때마다 새 버전이 있는지 확인해요.
  - **macOS 앱, Windows `.exe`, AppImage는 스스로 업데이트해요.** 새 버전을 내려받아 설치하는 동안 IPAForge가 진행 상황을 보여 주고, 끝나면 저절로 다시 열려요. 무엇이 바뀌었는지는 **새로운 기능**에서 알려 줘요. 오프라인이면 지금 버전 그대로 열리고 다음에 다시 확인해요. 다운로드에 실패하면 **다시 시도**하거나, 릴리스 페이지를 열거나, 당분간 지금 버전을 그대로 쓸 수 있어요.
  - **`.msi`, `.deb`, `.rpm` 패키지는 스스로 업데이트할 수 없어요.** IPAForge가 새 버전이 나왔다고 알려 주고 받을 파일 이름을 알려 줘요. 기존 설치 위에 설치하세요. Apple ID, 앱, 설정은 그대로 남아요.
  - **모든 업데이트는 설치 전에 확인해요.** 파일에는 IPAForge의 릴리스 워크플로가 해당 버전에 대해 만든 Sigstore 서명이 있어야 해요. 릴리스 후에 변경되었거나 그 워크플로가 게시하지 않은 파일은 거부돼요.
  - 사이드바 맨 아래의 **새로운 기능**에는 모든 버전의 변경 사항이 나와요. 릴리스 노트는 영어로 되어 있어요.
- **회사 프록시와 직접 운영하는 서버:** IPAForge는 자체 인증서와 함께 시스템이 신뢰하는 인증서도 신뢰해요. 회사에서 HTTPS를 검사하거나 자체 인증 기관을 쓰는 anisette 서버를 운영한다면 그 인증서를 시스템 저장소에 추가하세요(macOS는 키체인 접근, Windows는 인증서 관리자, Linux는 `/usr/local/share/ca-certificates`).
- **제거:**
  - **Windows:** 설정 › 앱.
  - **macOS:** IPAForge를 휴지통으로 드래그하세요.
  - **Linux:** AppImage나 패키지를 삭제하세요.
- **저장된 계정**은 시스템 키체인에 보관돼요. 계정을 지우고 싶다면 제거하기 전에 **관리 → 계정**에서 로그아웃하세요.

## 문제가 있나요?

- [기기](../../device.md)는 기기 오류를, [Apple 계정](../../apple-account.md)은 로그인 오류를 설명해요. 모든 오류 메시지에는 코드가 적혀 있어요.
- 그래도 해결되지 않나요? 오류 코드와 함께 [이슈를 열어 주세요](https://github.com/IPAForge/ipaforge/issues/new/choose). Apple ID 암호, 인증 코드, 페어링 파일, 인증서, 기기 UDID는 **절대 게시하지 마세요**.
