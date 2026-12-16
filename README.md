# Daybreak

Habit tracker, installed on an iPhone from its web address. Static site, no build step.

- `index.html`: the whole app (styles, markup, script).
- `sw.js`: offline copy. Pages load from the saved copy and refresh in the background, so a new version shows on the second open. Raise the cache name (`daybreak-1`) when an icon or font changes.
- `manifest.webmanifest`, icons, fonts: what the Home Screen install needs.

Habits are stored only in the phone's `localStorage`, under the key `daybreak`. Keep that key and its data shape, and keep the web address, or saved habits are lost.

Every push to `main` is deployed once the Vercel project is connected to this repository.
