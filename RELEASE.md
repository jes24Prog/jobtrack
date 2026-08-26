# Release Process

This document covers how to build, sign, and publish a release of JobTrack.

---

## 1. Prepare the Release

### Update versions

Keep `package.json` and `android/app/build.gradle` in sync.

```bash
# package.json
# Update "version" field (e.g., "1.0.0" → "1.1.0")

# android/app/build.gradle
# Update versionName and versionCode
# versionName: "1.1.0"
# versionCode: 2  (increment by 1 each release)
```

### Update CHANGELOG.md

Add an entry at the top under a new version heading following [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) format:

```markdown
## [1.1.0] - 2026-09-15

### Added
- Feature X

### Fixed
- Bug Y
```

### Create a release branch

```bash
git checkout -b release/1.1.0
```

---

## 2. Verify

### Run the full test suite

```bash
npm run test:ci
```

### Run linting and type checks

```bash
npm run lint:check
npm run typecheck
```

### Run formatting check

```bash
npm run format:check
```

All checks must pass before proceeding.

---

## 3. Build

### Debug APK (for internal testing)

```bash
npm run build:android:debug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK (for direct install / sideloading)

```bash
npm run build:android:release
# Output: android/app/build/outputs/apk/release/app-release.apk
```

### Release AAB (for Google Play Console)

```bash
npm run build:android:bundle
# Output: android/app/build/outputs/bundle/release/app-release.aab
```

---

## 4. Signing

### Keystore setup

Release builds must be signed with a release keystore. The default debug keystore is **not** suitable for production.

Create a release keystore:

```bash
keytool -genkeypair \
  -v \
  -storetype PKCS12 \
  -keystore jobtrack-release.keystore \
  -alias jobtrack \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

### Configure signing

Edit `android/app/build.gradle` to add a `release` signing config:

```groovy
signingConfigs {
    release {
        storeFile file(System.getenv("KEYSTORE_PATH") ?: 'jobtrack-release.keystore')
        storePassword System.getenv("KEYSTORE_PASSWORD") ?: ''
        keyAlias System.getenv("KEY_ALIAS") ?: 'jobtrack'
        keyPassword System.getenv("KEY_PASSWORD") ?: ''
    }
}

buildTypes {
    release {
        signingConfig signingConfigs.release
        minifyEnabled true
        proguardFiles getDefaultProguardFile("proguard-android.txt"), "proguard-rules.pro"
        shrinkResources true
    }
}
```

### Environment variables

Set these locally or in your CI environment:

| Variable | Description |
|---|---|
| `KEYSTORE_PATH` | Absolute path to the `.keystore` file |
| `KEYSTORE_PASSWORD` | Keystore password |
| `KEY_ALIAS` | Key alias (e.g., `jobtrack`) |
| `KEY_PASSWORD` | Key password |

### Security rules

- **Never** commit keystore files or passwords to version control
- Add `*.keystore` and `*.jks` to `.gitignore`
- Store release keystore credentials in a secrets manager or CI environment variables
- Use a separate keystore per environment (staging, production)

---

## 5. Test on Device

1. Install the release APK on a physical Android device:

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

2. Verify all critical paths:
   - Onboarding flow
   - Application CRUD
   - Interview scheduling and notifications
   - Calendar views
   - Analytics data
   - Import/export
   - Theme switching (light, dark, system)
   - Deep links

3. Verify no debug artifacts appear (DevMenu, console logs, debug banner).

---

## 6. Publish

### Google Play Console (Internal Testing)

1. Sign in to [Google Play Console](https://play.google.com/console)
2. Navigate to **JobTrack** → **Production** (or **Internal Testing**)
3. Click **Create new release**
4. Upload the signed AAB file
5. Fill in release notes (copy from CHANGELOG.md)
6. Submit for review

### Direct distribution (APK)

Share the signed APK directly with testers or distribute through a private channel.

---

## 7. Tag the Release

```bash
git checkout main
git merge release/1.1.0
git tag -a v1.1.0 -m "Release v1.1.0"
git push origin main --tags
```

---

## Versioning

JobTrack follows [Semantic Versioning](https://semver.org/):

| Component | Rule |
|---|---|
| **MAJOR** | Breaking changes (database schema changes requiring migration, API changes) |
| **MINOR** | New features, backward compatible |
| **PATCH** | Bug fixes, backward compatible |

Examples:

- `1.0.0` → `1.0.1`: bug fix
- `1.0.1` → `1.1.0`: new feature
- `1.1.0` → `2.0.0`: breaking change (e.g., schema migration that drops columns)

### Version locations

| File | Field |
|---|---|
| `package.json` | `"version"` |
| `android/app/build.gradle` | `versionName`, `versionCode` |
| `CHANGELOG.md` | Section heading |
| `README.md` | Version footer |

---

## Build Flavors

The Android project defines three product flavors:

| Flavor | Suffix | Use |
|---|---|---|
| `dev` | `.dev` | Local development |
| `staging` | `.staging` | Staging environment testing |
| `production` | (none) | Production release |

Build a specific flavor:

```bash
cd android
./gradlew assembleProductionRelease    # Production release APK
./gradlew bundleProductionRelease      # Production release AAB
```

---

## CI/CD Recommendations

For automated releases:

1. Store the release keystore as an encrypted CI secret
2. Run `test:ci`, `lint:check`, and `typecheck` in the pipeline
3. Build the AAB with `bundleProductionRelease`
4. Use Fastlane or Google Play Developer API to upload to Play Console
5. Tag the commit in git
