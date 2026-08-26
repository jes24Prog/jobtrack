# Architecture

JobTrack follows a **feature-oriented architecture with the repository pattern**. The codebase is organized so that UI components never talk to the database directly. Instead, data flows through a clean three-layer pipeline: screen components call hooks, hooks call repositories, and repositories interact with SQLite.

---

## Directory Structure

```
src/
├── components/          # Reusable UI components
├── screens/             # Screen components (one per route)
├── navigation/          # React Navigation setup (tabs, stacks, deep links)
├── database/            # SQLite schema, migrations, and connection manager
├── repositories/        # Data access layer (one repository per entity)
├── hooks/               # React hooks (one hook per entity or domain)
├── theme/               # Design tokens, colors, typography, spacing
├── types/               # TypeScript type definitions and interfaces
├── constants/           # App-wide constants and default data
└── utils/               # Pure utility functions (formatting, helpers)
```

### Future directories

```
├── features/            # Feature-specific modules (co-located logic)
├── domain/              # Domain models and value objects
├── services/            # Business logic services
└── validation/          # Input validation schemas and rules
```

---

## Data Flow

```
┌────────────┐     ┌────────────┐     ┌────────────┐     ┌────────────┐
│   Screen   │────▶│    Hook    │────▶│ Repository │────▶│  Database  │
│  Component │     │            │     │            │     │   (SQLite) │
└────────────┘     └────────────┘     └────────────┘     └────────────┘
                          │
                          ▼
                   ┌────────────┐
                   │ Activity   │
                   │    Log     │
                   └────────────┘
```

1. **Screen** renders UI and calls hook methods in response to user actions.
2. **Hook** manages loading/error state and delegates to the repository.
3. **Repository** executes parameterized SQL queries and returns typed results.
4. **Database** persists data in SQLite via `react-native-sqlite-storage`.

Activity logging happens at the repository level. Every create, update, and delete operation writes an entry to the activity log table, which powers the dashboard feed.

---

## Database Layer

### Connection

SQLite is managed through a singleton connection manager in `src/database/`. The database file is stored in the app's document directory and is opened once on app launch.

### Schema

The schema is normalized with foreign keys between tables. Core entities:

- `applications` — job applications
- `companies` — employer information
- `contacts` — people at companies
- `interviews` — scheduled interviews
- `tasks` — to-do items
- `notes` — categorized notes
- `documents` — file references with version tracking
- `offers` — offer details
- `tags` — user-defined labels
- `application_tags` — many-to-many junction
- `status_pipeline` — customizable pipeline stages
- `activity_log` — audit trail for all changes
- `application_drafts` — auto-saved multi-step form state
- `settings` — key-value app settings
- `goals` — job search goals with targets
- `saved_filters` — persisted filter presets

### Migrations

Migrations are version-tracked. The database stores a `schema_version` integer. On each app launch, the connection manager compares the stored version against the code version and runs any pending migrations sequentially.

```
v1 → CREATE applications, companies, contacts, ...
v2 → ADD status_pipeline, reorderable statuses
v3 → ADD activity_log
v4 → ADD application_drafts
v5 → ADD goals, saved_filters
```

Migrations are pure SQL scripts that run inside a transaction. If a migration fails, the transaction rolls back and the app logs an error.

### Indexes

Key indexes for performance:

- `applications.status` — filtered list views
- `applications.company_id` — company detail queries
- `applications.created_at` — sorted lists
- `interviews.scheduled_at` — calendar and upcoming events
- `tasks.due_date` — task list sorting
- `activity_log.created_at` — activity feed ordering
- `application_drafts.updated_at` — draft cleanup

---

## Repository Pattern

Each entity has a dedicated repository in `src/repositories/`. Repositories are the **only** layer that imports and calls SQLite.

### Responsibilities

- Open and use the database connection
- Execute parameterized SQL queries
- Map result sets to TypeScript types
- Return typed arrays or single objects
- Never import React hooks or UI components

### Interface

Every repository exports a consistent set of functions:

```typescript
// Example: ApplicationsRepository
export const ApplicationsRepository = {
  getAll: (filters?: ApplicationFilters) => Application[],
  getById: (id: string) => Application | null,
  create: (input: CreateApplicationInput) => Application,
  update: (id: string, input: UpdateApplicationInput) => Application,
  delete: (id: string) => void,
  search: (query: string) => Application[],
  getStats: () => ApplicationStats,
  // ... entity-specific methods
};
```

### Benefits

- **Testability**: repositories can be mocked in isolation
- **Swappability**: the SQLite implementation can be replaced with an API client for cloud sync without changing hooks or screens
- **Readability**: SQL is contained in one place per entity

---

## Hook Pattern

Each entity or domain has a custom hook in `src/hooks/`. Hooks are the bridge between UI and data.

### Responsibilities

- Manage `loading` and `error` state
- Call repository methods
- Return fresh data after mutations
- Delegate business logic to repositories

### Interface

```typescript
// Example: useApplications hook
export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => { ... }, []);
  const create = useCallback(async (input: CreateApplicationInput) => { ... }, []);
  const update = useCallback(async (id: string, input: UpdateApplicationInput) => { ... }, []);
  const remove = useCallback(async (id: string) => { ... }, []);

  useEffect(() => { load(); }, [load]);

  return { applications, loading, error, load, create, update, remove };
}
```

### Rules

- One hook per entity or domain concept
- Hooks never import repositories directly in production; they go through a thin service layer when business logic grows complex
- Hooks handle refetching after mutations to keep UI in sync

---

## Theme System

### Design Tokens

Tokens are defined in `src/theme/` and cover:

- **Colors**: primary, secondary, background, surface, error, success, warning, and their variants
- **Spacing**: a consistent scale (xs, sm, md, lg, xl, xxl)
- **Typography**: font sizes, weights, and line heights
- **Border radii**: sm, md, lg, full
- **Shadows**: elevation levels

### Theme Modes

Three modes are supported:

1. **Light** — high contrast, dark text on light backgrounds
2. **Dark** — low contrast, light text on dark backgrounds
3. **System** — follows the device setting via `Appearance` API

### Implementation

- A `ThemeContext` provides the active theme object to the component tree
- The `useThemedStyles` hook returns a style object derived from the current theme, enabling dynamic theming without prop drilling
- `react-native-paper` is configured with the custom theme so Material Design components match the app's palette

---

## Navigation

### Structure

```
RootStack
├── Onboarding (stack - conditional)
└── MainTabs
    ├── DashboardTab   →  DashboardScreen
    ├── ApplicationsTab → ApplicationsStack
    │   ├── ApplicationListScreen
    │   ├── ApplicationKanbanScreen
    │   └── ApplicationDetailScreen
    ├── CalendarTab    →  CalendarScreen
    ├── AnalyticsTab   →  AnalyticsScreen
    └── MoreTab        → MoreStack
        ├── CompaniesScreen
        ├── ContactsScreen
        ├── TasksScreen
        ├── NotesScreen
        ├── DocumentsScreen
        ├── OffersScreen
        ├── GoalsScreen
        ├── TagsScreen
        └── SettingsScreen
```

### Bottom Tabs

Five tabs at the bottom:

1. **Dashboard** — overview and activity
2. **Applications** — list, kanban, and detail
3. **Calendar** — month, week, and agenda views
4. **Analytics** — charts and metrics
5. **More** — companies, contacts, tasks, notes, documents, offers, goals, tags, settings

### Deep Links

The app registers a custom URL scheme (`jobtrack://`) and handles paths like:

```
jobtrack://application/:id
jobtrack://company/:id
jobtrack://interview/:id
jobtrack://task/:id
```

### Type Safety

Navigation params are fully typed using React Navigation's `NativeStackScreenProps` and `BottomTabScreenProps` generics. TypeScript catches invalid route names and param shapes at compile time.

---

## State Management

| Layer | Mechanism | Scope |
|---|---|---|
| UI state | `useState` / `useReducer` in components | Form inputs, modals, toggles, local UI flags |
| Persistent state | SQLite via repositories | All app data (applications, companies, tasks, etc.) |
| Theme state | `ThemeContext` (React Context) | Active theme mode and resolved colors/typography |
| Navigation state | React Navigation | Current route, params, tab index |

JobTrack does **not** use Redux, Zustand, or MobX. The combination of React hooks for ephemeral state and SQLite for persistent state keeps the architecture simple and the bundle small.

---

## Future: Cloud Sync

The repository pattern makes cloud sync straightforward without touching UI code.

### Approach

1. Define a `CloudSyncService` that pushes/pulls data between SQLite and a remote API
2. Swap individual repository methods to call the API instead of (or in addition to) SQLite
3. Use a conflict resolution strategy (last-write-wins or field-level merge)
4. Sync runs in the background when the device has connectivity

### What stays the same

- All screen components
- All hooks (they call repositories, not SQLite)
- All navigation
- All theme code

### What changes

- Repository internals (SQL → API calls or hybrid)
- A new `sync/` module for sync state, conflict resolution, and queue management

This separation means cloud sync can be added incrementally, one entity at a time, with zero UI changes.
