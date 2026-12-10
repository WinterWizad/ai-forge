# M10 — APK + on-device alpha · evidence

> Milestone **M10** (TEST-003, STORE, first APK, hardware alpha).
> Report: `docs/milestones/M10.md`.

## Chain (live, this session)

```
npm run verify .... lint 0 · typecheck 0 · tests 181/181 · content 2026.09.11 | 60 modules
audit:a11y ........ 0 critical findings across all src screens
audit:secrets ..... clean across 223 files (pre-build) and 223 files (post-export)
audit:budget ...... 27 chunks · total gz 474.1 KB · largest gz 122.4 KB (≤300 / ≤700 KB)
```

## APK facts (`output/ai-forge-v1.0-debug.apk`)

```
bytes ....... 6,696,674
sha256 ...... 741E4E2A8AA470F235E0CC6D4044616D4FF7A198D8C24D347A5A7B9CEAD04D7D
package ..... com.aiforge.app · versionCode 1 · versionName 1.0
activity .... com.aiforge.app.MainActivity (launchable, label 'AI Forge')
sdk ......... minSdk 24 · targetSdk 36
permissions . INTERNET, RECEIVE_BOOT_COMPLETED, WAKE_LOCK, POST_NOTIFICATIONS,
              SCHEDULE_EXACT_ALARM (+ app-private DYNAMIC_RECEIVER_NOT_EXPORTED)
plugins ..... app, keyboard, local-notifications, preferences, splash-screen
```

Built via `npm install @capacitor/android` → `npx cap add android` → `npm run mobile`
→ `.\gradlew.bat assembleDebug` (Gradle 8.14.3, JDK 21, SDK platform-tools + build-tools 36).

## Device session (POCO 22071219CG · Android 14 · SDK 34)

```
adb devices .................... 9pqgrsmvo7irqody  device
adb install -r <apk> ........... INSTALL_FAILED_USER_RESTRICTED (MIUI gate, expected)
  → on-device "Install via USB" allow (one-time)
adb install -r <apk> ........... Success
am start MainActivity .......... pid 19330, topResumedActivity = MainActivity
```

Golden path (coordinate taps verified per screenshot):
goal "Get hired" → Continue → baseline 3/3/3 → Continue → track T1 (all 7 listed,
"SUGGESTED FOR YOU: T1") → Continue → 2h budget → "Open the forge" → Today
("Back in the forge", FIRST FORGE card, Level 1, 5-tab nav).

```
am force-stop .................. pid gone
am start (relaunch) ............ Today screen, onboarding NOT reshown (persist ✓)
MAP tab ........................ spine, T1 OPEN, 75% gates, CONTENT V2026.09.11
SETTINGS tab ................... AI ASSIST · OPTIONAL (FR-006/007) live on device
system permission prompts ...... none observed before any first win (M7 ✓)
```

Note: one tap missed the MAP tab and opened the system recents overview (coordinate
driving is blind); the app card resumed cleanly — multitasking confirmed incidentally.
That screenshot was discarded; the 12 kept captures are listed below.

## Screenshots (`screenshots/`)

| File | Shows |
|---|---|
| 01-launch.png | Onboarding goal step, fresh install |
| 02-goal-selected.png | "Get hired" selected, Continue armed |
| 03-baseline.png | "Where do you stand?" unanswered |
| 04-baseline-answered.png | Q1 answered (missed Q2/Q3 — retargeted) |
| 05-baseline-answered.png | Q1+Q2 answered |
| 06-baseline-all.png | 3/3/3, Continue armed |
| 07-track.png | "Pick your door", all 7 tracks, T1 suggested |
| 08-time.png | Weekly budget 2h, path preview |
| 09-today.png | Today after "Open the forge" |
| 10-relaunch.png | Today after force-stop + relaunch (no onboarding) |
| 12-map.png | Forge Map on device |
| 13-settings.png | Settings incl. AI ASSIST BYOK section |

Capture method (PowerShell-safe): `adb shell screencap -p /sdcard/…` + `adb pull`
(`adb exec-out` + `>` redirection corrupts PNGs under PowerShell 5.1).
