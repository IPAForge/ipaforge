[← חזרה ל-README](../../../README.md) · [תחילת העבודה →](../../getting-started.md)

# התקנת IPAForge

> **IPAForge נמצא בשלב אלפא.** גרסאות הבדיקה הראשונות זמינות ב**[דף ה-Releases](https://github.com/IPAForge/ipaforge/releases)** כגרסאות מקדימות. הן עובדות, אבל צפו לפינות לא מלוטשות, ו[דווחו](#problems) על מה שנשבר.

## הורדה

הורידו את IPAForge מ**[דף ה-Releases](https://github.com/IPAForge/ipaforge/releases)**, ורק משם. כל גרסה מפרטת את סכומי הביקורת SHA-256 של הקבצים שלה בקובץ `SHA256SUMS.txt`.

| המחשב שלכם | קובץ |
|---|---|
| **Mac עם שבב Apple** (M1 ואילך) | `IPAForge-<version>-mac-arm64.dmg` |
| **Mac עם Intel** | `IPAForge-<version>-mac-x64.dmg` |
| **Windows 10/11** (x64; רץ גם על Windows on Arm) | `IPAForge-<version>-win-x64.exe`, או `.msi` להתקנות מנוהלות |
| **Linux** (x64, arm64) | `IPAForge-<version>-linux-*.AppImage` רץ בכל מקום; `.deb` ו-`.rpm` משתלבים עם מנהל החבילות שלכם |

קבצי `.zip`, `.blockmap` ו-`latest*.yml` מיועדים לעדכונים אוטומטיים; אין בהם צורך.

### בדיקת קובץ שהורדתם

לצד כל קובץ יש חתימה, `<file>.sigstore.json`, שנוצרה על ידי תהליך השחרור (release workflow) עם זהות ה-GitHub שלו: היא מוכיחה שהקובץ נבנה על ידי תהליך המאגר הזה מתג השחרור, ושלא השתנה מאז. עם [cosign](https://docs.sigstore.dev/cosign/system_config/installation/):

```sh
cosign verify-blob IPAForge-<version>-mac-arm64.dmg \
  --bundle IPAForge-<version>-mac-arm64.dmg.sigstore.json \
  --certificate-identity "https://github.com/IPAForge/ipaforge/.github/workflows/release.yml@refs/tags/v<version>" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

גרסאות עד 0.1.0-alpha.4 נוצרו לפני שהמאגר עבר לארגון IPAForge: אצלן הזהות מתחילה ב-`https://github.com/SirReaDy/ipaforge/`.

אפליקציית macOS עצמה חתומה בתעודה של IPAForge עצמו. כדי לבדוק את האפליקציה שהתקנתם:

```sh
codesign -d -r- /Applications/IPAForge.app
```

היא חייבת להדפיס בדיוק:

```
designated => identifier "io.github.sirready.ipaforge" and certificate root = H"72fc71d719dcb0c2bf3caf939a41d6c3afb1da63"
```

(טביעת האצבע SHA-256 של התעודה היא `34:91:A0:2E:C9:E5:2B:B7:A1:70:73:12:BA:B2:91:D8:9B:75:D8:A9:5B:B3:01:F4:50:3A:CB:4D:9D:67:DE:BD`.)

אף אחת משתי הבדיקות אינה מחליפה את האישור (notarisation) של Apple, ולכן המערכת עדיין תשאל לפני הפתיחה הראשונה (בהמשך).

### פתיחת IPAForge בפעם הראשונה

IPAForge עדיין אינו מאושר על ידי Apple ואינו חתום בתעודת Windows, ולכן המערכת שואלת פעם אחת לפני שהיא פותחת הורדה חדשה.

**macOS**

1. פתחו את ה-DMG וגררו את **IPAForge** אל **Applications**.
2. פתחו את IPAForge. macOS מציגה *לא ניתן לפתוח את "IPAForge"* כי Apple לא יכולה לבדוק אותו. לחצו על **סיום** (ולא על *העבר לאשפה*).
3. פתחו **הגדרות המערכת › פרטיות ואבטחה** וגללו למטה אל **אבטחה**. ליד *"IPAForge" נחסם כדי להגן על ה-Mac שלך* לחצו על **פתח בכל זאת**, ואשרו עם הסיסמה או Touch ID.
4. IPAForge נפתח, ומכאן והלאה הוא נפתח כרגיל. כל גרסה חדשה שתורידו תשאל שוב פעם אחת.

מתוך Terminal, הפקודה `xattr -dr com.apple.quarantine /Applications/IPAForge.app` מדלגת על שלבים 2 ו-3.

**מחזיק המפתחות (keychain).** בפעם הראשונה שתתחברו, macOS שואלת אם IPAForge רשאי להשתמש ב-*IPAForge Safe Storage*, פריט מחזיק המפתחות שלו עצמו, שמגן על ה-Apple ID השמורים שלכם (Chrome, VS Code ו-Slack שומרים את שלהם באותו אופן). לחצו על **אפשר תמיד**. כל גרסה של IPAForge חתומה באותה תעודת IPAForge, ולכן עדכונים לא ישאלו שוב. עם **אל תאפשר**, IPAForge עדיין עובד אבל שומר את ה-Apple ID רק עד שייסגר, ו**חשבונות** אומר זאת.

**Windows.** SmartScreen מודיע שהוא הגן על המחשב שלכם: לחצו על **מידע נוסף › הפעל בכל זאת**.

**Linux** אינה בודקת חתימות; הפכו את ה-AppImage להפיך להרצה (בהמשך).

מגרסה 0.1.0-alpha.4 ואילך IPAForge מעדכן את עצמו: ראו [עדכון והסרה](#updating-and-uninstalling).

## לפני שמתחילים

1. **Apple ID.** חשבון חינמי מתאים. השתמשו בחשבון שאימות הדו-שלבי שלו יכול להציג קוד במכשיר Apple (iPhone, iPad או Mac). Apple כרגע מסרבת לאימות באמצעות SMS בלבד עבור אפליקציות צד שלישי.
2. **ה-iPhone או ה-iPad שלכם, עם iOS 15 ואילך וקוד גישה מוגדר**, וכבל USB שמעביר נתונים.
3. **מה המחשב שלכם צריך כדי לתקשר עם המכשיר:**

| מערכת | מה צריך |
|---|---|
| **Windows** | **Apple Devices** מ-Microsoft Store (או iTunes מ-apple.com), שמתקין את Apple Mobile Device Service |
| **macOS** | שום דבר נוסף |
| **Linux** | `usbmuxd`, למשל `sudo apt install usbmuxd` / `sudo dnf install usbmuxd`; הוא מופעל כשמחברים מכשיר |

**Wi-Fi:** לאחר שמכשיר חובר פעם בכבל, IPAForge יכול להתקין אליו דרך Wi-Fi באותה רשת, גם בלי ש-usbmuxd רץ. ב-macOS, אפשרו ל-**IPAForge** למצוא מכשירים ברשת המקומית כשתתבקשו (הגדרות המערכת › פרטיות ואבטחה › רשת מקומית). ב-Windows, אפשרו ל-IPAForge לעבור דרך חומת האש אם תתבקשו.

## התקנה

### Windows
1. הריצו את `IPAForge-<version>-win-x64.exe` ופעלו לפי המתקין (בפעם הראשונה, **מידע נוסף › הפעל בכל זאת**).
2. הפעילו את IPAForge מתפריט התחלה.

### macOS
1. פתחו את `IPAForge-<version>-mac-<arch>.dmg` וגררו את **IPAForge** אל **Applications**.
2. הפעילו אותו מתיקיית Applications (בפעם הראשונה, אשרו אותו כמתואר למעלה).

### Linux
- **AppImage:** `chmod +x IPAForge-<version>-linux-*.AppImage`, ואז הריצו אותו.
- **Debian/Ubuntu:** `sudo apt install ./IPAForge-<version>-linux-amd64.deb`
- **Fedora/openSUSE:** `sudo dnf install ./IPAForge-<version>-linux-x86_64.rpm`

## הפעלה ראשונה

התחילו ב**התקנה**: היא אומרת מה לתקן קודם, דבר אחד בכל פעם (הגדרה ראשונית מודרכת תגיע בגרסה מאוחרת יותר):

1. **חברו את המכשיר** והקישו עליו **סמוך**. בטלו קודם את נעילתו.
2. **מצב מפתח** (Developer Mode, iOS 16 ואילך): IPAForge גורם למתג להופיע ב**הגדרות › פרטיות ואבטחה**. הפעילו אותו, והמכשיר יופעל מחדש.
3. **היכנסו עם ה-Apple ID שלכם** והזינו את הקוד שמוצג במכשיר המהימן שלכם.
4. **בחרו את הצוות שלכם**, אם ל-Apple ID יש יותר מאחד.
5. **בחרו מה להתקין:** SideStore, LiveContainer + SideStore, או קובצי ה-`.ipa` שלכם.

לאחר התקנת SideStore:
- **סמכו על פרופיל המפתח:** **הגדרות › כללי › VPN וניהול מכשירים**.
- **התקינו את LocalDevVPN** מה-App Store; SideStore משתמש בו כדי לרענן אפליקציות.
- פתחו את SideStore והיכנסו.

IPAForge מציב אוטומטית את קובץ ההתאמה (pairing) והתעודה ש-SideStore צריך.

## עדכון והסרה

- **עדכונים:** IPAForge בודק אם יש גרסה חדשה בכל פתיחה.
  - **אפליקציית macOS, קובץ ה-`.exe` של Windows וה-AppImage מעדכנים את עצמם.** בזמן שהגרסה החדשה יורדת ומותקנת, IPAForge מציג את ההתקדמות, ואז נפתח שוב מעצמו, ו**מה חדש** אומר מה השתנה. אם אין חיבור, הוא נפתח כפי שהוא ובודק שוב בפעם הבאה. אם ההורדה נכשלת אפשר **לנסות שוב**, לפתוח את דף הגרסה, או להמשיך לבינתיים עם הגרסה הנוכחית.
  - **חבילות `.msi`, `.deb` ו-`.rpm` אינן יכולות לעדכן את עצמן.** IPAForge אומר שיצאה גרסה חדשה ומציין את הקובץ להורדה. התקינו אותו מעל הקיים: ה-Apple ID, האפליקציות וההגדרות שלכם נשמרים.
  - **כל עדכון נבדק לפני שהוא מותקן.** הקובץ שלו חייב לשאת את חתימת Sigstore שתהליך השחרור של IPAForge יצר לגרסה זו. קובץ ששונה לאחר השחרור, או שלא פורסם על ידו, נדחה.
  - **מה חדש** בתחתית סרגל הצד מפרט את השינויים בכל גרסה. הערות השחרור הן באנגלית.
- **שרתי פרוקסי ארגוניים והשרתים שלכם:** IPAForge סומך על התעודות שהמערכת שלכם סומכת עליהן, וגם על שלו. אם הארגון שלכם בודק תעבורת HTTPS, או שאתם מריצים שרת anisette עם רשות אישורים משלכם, הוסיפו את התעודה שלו למאגר התעודות של המערכת (Keychain Access ב-macOS, מנהל התעודות ב-Windows, `/usr/local/share/ca-certificates` ב-Linux).
- **הסרה:**
  - **Windows:** הגדרות › אפליקציות;
  - **macOS:** גררו את IPAForge לאשפה;
  - **Linux:** הסירו את ה-AppImage או את החבילה.
- **החשבונות השמורים שלכם** נשמרים במחזיק המפתחות של המערכת. התנתקו מהם ב**ניהול ← חשבונות** לפני ההסרה אם אתם רוצים שיימחקו.

## בעיות?

- [מכשיר](../../device.md) מסביר שגיאות מכשיר, ו[חשבון Apple](../../apple-account.md) מסביר שגיאות כניסה. כל הודעת שגיאה מציינת את הקוד שלה.
- עדיין תקועים? [פתחו issue](https://github.com/IPAForge/ipaforge/issues/new/choose) עם קוד השגיאה. **לעולם אל תפרסמו** את סיסמת ה-Apple ID, קודי אימות, קובצי התאמה (pairing), תעודות או את ה-UDID של המכשיר.
