# User Personas & States

## User Personas

### By [Category 1]




| Persona        | Description    | Key Considerations                   |
| -------------- | -------------- | ------------------------------------ |
| [Persona name] | [Who they are] | [What matters for product decisions] |


### By [Category 2]


| Persona        | Description    | Key Considerations                   |
| -------------- | -------------- | ------------------------------------ |
| [Persona name] | [Who they are] | [What matters for product decisions] |


---

## User States

### Onboarding Status


| State       | Description                   | Transitions   |
| ----------- | ----------------------------- | ------------- |
| NOT_STARTED | User has not begun onboarding | → IN_PROGRESS |
| IN_PROGRESS | User is going through signup  | → COMPLETED   |
| COMPLETED   | Onboarding finished           | → Next flow   |


### Authentication Status




| State   | Description   | Transitions   |
| ------- | ------------- | ------------- |
| [state] | [description] | [transitions] |


### Account Status


| State     | Description             | Transitions           |
| --------- | ----------------------- | --------------------- |
| active    | Normal operating state  | → suspended, → closed |
| suspended | Temporarily restricted  | → active, → closed    |
| closed    | Permanently deactivated | Terminal state        |


### Transaction States




| State   | Description   |
| ------- | ------------- |
| [state] | [description] |


### Connectivity / Device States


| State      | Description           | Access                  |
| ---------- | --------------------- | ----------------------- |
| online     | Normal connectivity   | Full feature access     |
| offline    | No network connection | Cached data only        |
| degraded   | Slow connection       | Reduced functionality   |
| background | App not in foreground | Push notifications only |


### Notification Preferences


| State          | Description                    | Access                   |
| -------------- | ------------------------------ | ------------------------ |
| all-enabled    | All notification categories on | Full push, email, in-app |
| essential-only | Only critical alerts           | Limited push             |
| disabled       | All notifications off          | In-app only              |
| not-prompted   | User has not been asked yet    | Pre-permission state     |


