# Registry schema `canon-os.registry/0.2`

Top level

| Field | Type | Meaning |
|---|---|---|
| `schema` | string | Format version |
| `updated` | date | Last edit (YYYY-MM-DD) |
| `updated_by` | string | Who edited it |
| `apps` | App[] | Every app |
| `running` | Item[] | Work in progress right now |
| `needs_you` | Item[] | Things waiting on Jonathon |
| `apps[].version` | string | Optional. Latest shipped version (e.g. v0.7), shown as a tile badge. Update it when a new version ships. |
| `routine` | Step[] | Optional. My Day steps in order: `slot` (school, fitness, calendar, bills, savings or other), `label`, `verb`, `app` (app id or null), `soon` (text shown until the app is active), `also` (optional second app id, shown as a second button) |

App

| Field | Type | Meaning |
|---|---|---|
| `id` | string | kebab-case, stable |
| `name` | string | Display name |
| `group` | string | Home screen zone: Tools, Life, Play (new zones are fine and sort after these) |
| `folder` | string, optional | Puts the app inside a folder tile in its zone, e.g. "Arcade", "Kids' learning" |
| `purpose` | string | One line |
| `status` | `active` \| `planned` \| `paused` \| `retired` \| `unknown` | |
| `link` | https URL or null | Where to open it. Only `https://` links are shown |
| `data` | string | Where its data lives |
| `repo` | `owner/name` or null | GitHub repo |
| `platform` | `claude` \| `gpt` \| `unknown` | Who built or runs it |
| `guess` | bool | true when Claude inferred details that need confirming |

Item: `title`, `detail`, optional `link` (https), optional `since` (date).

Never put personal info about kids, parents or team members in the registry. The repo copy is public.
