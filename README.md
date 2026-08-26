# JobTrack

A production-ready Android job application tracker built with React Native + TypeScript.

Track every application, interview, offer, and follow-up in one place. JobTrack runs entirely offline on your device with a local SQLite database and optional Android notifications for key deadlines.

---

## Features

### Dashboard
- Application overview with total counts and status breakdown
- Funnel visualization from applied to offer
- Upcoming events (interviews, tasks, follow-ups)
- Recent activity feed

### Application Management
- List view and kanban board for pipeline tracking
- Multi-step application creation with auto-saved drafts
- Customizable status pipeline with drag-and-drop reorder
- Duplicate application detection
- Saved filters and bulk actions

### Company & Contacts
- Company profiles with linked applications
- Contact management per company

### Interviews
- Scheduling with date and time picker
- Preparation checklists
- Calendar integration (month, week, and agenda views)

### Tasks
- Priority levels (low, medium, high, urgent)
- Due dates with overdue highlighting

### Notes
- Categorized notes (general, interview prep, salary research, etc.)

### Documents
- Upload and manage resumes and cover letters
- Version tracking per document

### Offers
- Salary, benefits, and start date tracking
- Side-by-side offer comparison

### Tags
- Custom tags with color coding
- Filter applications by tag

### Analytics
- Funnel conversion rates
- Source effectiveness
- Salary range analysis
- Time-to-response metrics

### Goals & Health
- Job search goals with progress tracking
- Application health monitoring (stale applications, missing info)

### Search & Organization
- Global search with history
- Saved filters for quick access

### Import / Export / Backup
- Export data as JSON or CSV
- Import from JSON or CSV
- Full backup and restore

### Notifications (Android)
- Interview reminders
- Task due date alerts
- Follow-up reminders
- Deadline notifications

### Android Integration
- Share job posting URLs directly into the app
- Deep links for direct navigation

### Onboarding
- First-run experience with setup guidance

### Themes & Accessibility
- Light, dark, and system-default themes
- Full accessibility support with screen reader labels

### Data
- Offline-first with SQLite
- No network dependency

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.87 | Cross-platform framework |
| TypeScript | 5.6 | Type safety |
| React Navigation | 7 | Navigation (bottom tabs, stacks, deep links) |
| SQLite | react-native-sqlite-storage 6 | Local database |
| Reanimated | 3 | Animations and gesture-driven transitions |
| Gesture Handler | 2 | Touch and gesture handling |
| React Native Paper | 5 | Material Design components |
| Notifee | 9 | Android push notifications |
| MaterialCommunityIcons | 10 | Icon library |

### Additional Libraries

| Library | Purpose |
|---|---|
| react-native-calendars | Calendar views |
| react-native-draggable-flatlist | Drag-and-drop list reordering |
| react-native-share | Android share intent |
| react-native-fs | File system access |
| react-native-document-picker | Document import |
| react-native-biometrics | Biometric authentication |
| react-native-permissions | Runtime permissions |
| uuid | Unique ID generation |
| date-fns | Date utilities |
| date-fns-tz | Timezone-aware date utilities |

---

## Prerequisites

- **Node.js** >= 18
- **npm** or **yarn**
- **Android Studio** with latest SDK
- **Android SDK** 35
- **Java** 17+

---

## Installation

```bash
# Clone the repository
git clone <repo-url>
cd JobTrack

# Install dependencies
npm install

# Start Metro bundler
npm start

# In a separate terminal, run on Android
npm run android
```

---

## Project Structure

```
JobTrack/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/             # Screen components
│   ├── navigation/          # React Navigation setup
│   ├── database/            # SQLite schema, migrations, connection
│   ├── repositories/        # Data access layer (one per entity)
│   ├── hooks/               # React hooks (one per entity)
│   ├── theme/               # Design tokens, colors, typography
│   ├── types/               # TypeScript type definitions
│   ├── constants/           # App constants, default data
│   └── utils/               # Utility functions
├── android/                 # Native Android project
├── __tests__/               # Jest tests
├── App.tsx                  # Root component
├── package.json
├── tsconfig.json
├── babel.config.js
├── metro.config.js
├── jest.config.js
├── jest.setup.js
├── .eslintrc.js
├── .prettierrc
├── .env.example
├── CHANGELOG.md
├── CONTRIBUTING.md
├── SECURITY.md
└── TESTING.md
```

---

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start Metro bundler |
| `npm run android` | Build and run on Android device/emulator |
| `npm run build:android:debug` | Build debug APK |
| `npm run build:android:release` | Build release APK |
| `npm run build:android:bundle` | Build release AAB for Play Store |
| `npm run lint` | Lint and auto-fix TypeScript/TSX files |
| `npm run lint:check` | Lint without auto-fix (CI mode) |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting without modifying files |
| `npm run typecheck` | Run TypeScript compiler for type checking |
| `npm run test` | Run Jest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:ci` | Run tests in CI mode with coverage |
| `npm run clean` | Clean Android build artifacts |
| `npm run reset` | Start Metro with cache reset |

---

## Building

### Debug APK

```bash
npm run build:android:debug
# Output: android/app/build/outputs/apk/debug/app-debug.apk
```

### Release APK

```bash
npm run build:android:release
# Output: android/app/build/outputs/apk/release/app-release.apk
```

### Release AAB (Google Play)

```bash
npm run build:android:bundle
# Output: android/app/build/outputs/bundle/release/app-release.aab
```

> **Note:** Release builds require a signing keystore. See [RELEASE.md](RELEASE.md) for signing configuration.

---

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|---|---|---|
| `APP_NAME` | Application display name | `JobTrack` |
| `APP_ENV` | Runtime environment | `development` |
| `APP_DEBUG` | Enable debug mode | `true` |
| `NOTIFICATION_API_KEY` | Notification service key (future) | - |
| `ANALYTICS_ENABLED` | Enable analytics (future) | `false` |

---

## Testing

```bash
# Run all tests
npm run test

# Watch mode (reruns on file changes)
npm run test:watch

# Coverage report
npm run test:coverage

# CI mode (single run, full coverage)
npm run test:ci
```

Tests use Jest with `@testing-library/react-native`. Mock setup is in `jest.setup.js`.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run linting and type checks: `npm run lint && npm run typecheck`
5. Run tests: `npm run test`
6. Commit your changes: `git commit -m "Add your feature"`
7. Push to the branch: `git push origin feature/your-feature`
8. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## License

This project is licensed under the MIT License.

---

## Version

**1.0.0**
