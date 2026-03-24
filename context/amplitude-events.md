# Analytics Event Taxonomy

> **Preference: Backend events over frontend events.** When instrumenting new features, prefer server-side events. Backend events are more reliable (no client-side drop-off), can be enriched automatically with user properties, and dispatched to all analytics platforms in a single call. Use frontend events only for UI interactions that have no backend equivalent (screen views, button clicks, toggles).

## Naming Conventions

- **Event names**: `object_action` format (e.g., `transfer_initiated`, `profile_viewed`)
- **Property names**: `snake_case` (e.g., `currency_code`, `transaction_amount`)
- **Standard property types**: `string`, `number`, `boolean`, `datetime`, `array`
- **Enum values**: lowercase with underscores (e.g., `kyc_pending`, `transfer_completed`)

## Architecture

| Component | Detail |
|-----------|--------|
| Central Dispatcher | [Your analytics service class/module] |
| Dispatch Method | [sync/async] |
| Platforms | [e.g., Amplitude, PostHog, Mixpanel, Segment] |
| Backend Path | [Service → Dispatcher → Platforms] |
| Frontend Path | [UI Action → SDK → Cloud] |
| Analytics Project | [Your project name and ID] |

## Global Properties

Properties sent with every event:

| Property | Type | Description |
|----------|------|-------------|
| user_id | string | Unique user identifier |
| session_id | string | Session identifier |
| platform | string | `ios`, `android`, `web` |
| app_version | string | Semantic version |
| device_type | string | Device model or browser |
| timestamp | datetime | Event timestamp (UTC) |

## Event Catalog

### Authentication & Session

| Event Name | Source | Purpose | Trigger | Key Properties |
|------------|--------|---------|---------|----------------|
| `auth_attempted` | [source] | Track login volume | User submits login | auth_method |
| `auth_succeeded` | [source] | Measure success rate | Login validated | auth_method, is_new_device |
| `auth_failed` | [source] | Detect failures | Auth fails | failure_reason |

### Onboarding

| Event Name | Source | Purpose | Trigger | Key Properties |
|------------|--------|---------|---------|----------------|
| `onboarding_started` | [source] | Funnel entry | User begins onboarding | account_type |
| `onboarding_step_completed` | [source] | Track progress | Step completed | step_name, step_number |
| `onboarding_completed` | [source] | Conversion milestone | All steps done | total_steps |

<!-- Add more event categories as needed:
### [Feature Category]
| Event Name | Source | Purpose | Trigger | Key Properties |
|------------|--------|---------|---------|----------------|
-->

## Known Gaps & Notes

<!-- Track any instrumentation gaps, duplicate events, or planned changes -->
