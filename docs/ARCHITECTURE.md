# Architecture (v0.1)

## The pieces

```
            Jonathon
               |
      Claude project chat  (coordinator / shell)
       /        |        \
   threads   artifacts   project memory
  (log)       (apps)     (what later sessions need to know)
                 |
          Home screen artifact
                 | reads (files capability)
       project files: canon-os/registry.json   <-- live registry
                 |
        snapshot committed here: registry/apps.json
                 |
     GPT / other AIs read the public repo (or the PC copy, later)
```

## Where the registry lives, and why

What the home screen artifact can actually read is the deciding factor. Artifact pages run under a strict content security policy: they **cannot fetch** GitHub, Drive or the PC. They can read the Claude project's files through the `files` capability.

| Option | Home screen can read it? | GPT can read it? | Editable without friction? | Verdict |
|---|---|---|---|---|
| Claude project files (`canon-os/registry.json`) | Yes, live | No | Yes, any Claude thread | **Live copy** |
| This GitHub repo (`registry/apps.json`) | No (fetch blocked) | Yes, it's public | Needs a PR per change | **Versioned snapshot** |
| PC folder (NucBox) | No | Yes | Yes | Later: mirror for GPT |
| Google Drive | No | Partly | Yes | Fallback only |
| Embedded in the page | Yes | No | Needs a republish | Built-in fallback when live read fails |

**Tradeoff:** there are two copies, so they can drift. Rule for v0.1: the project-files copy is the truth; each release commits a snapshot here and bumps `updated`.

## What "Running" and "Needs you" mean in v0.1

They are hand-maintained lists in the registry, updated by Claude threads. They are **not** live process state. Nothing in the platform lets an artifact see which threads are working. A later version could have the coordinator rewrite them on a schedule.
