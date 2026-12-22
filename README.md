# Pitcher mobility tracker

A web app for athletic trainers and coaches to screen pitchers, compare each one with their own baseline, and pick prehab. It works offline. Everything entered stays on the device it was entered on.

## Put it online with GitHub Pages

1. Put these files at the top level of the repository.
2. In the repository, open **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. The app appears at `https://<your-username>.github.io/<repository-name>/`.

On a free GitHub plan the repository has to be public. That shows the app's code, never anyone's records. **Never upload a backup or spreadsheet file to this repository.** `.gitignore` blocks the default file names as a safety net.

## Install it on a device

- **iPad or iPhone:** open the address in Safari, tap Share, then Add to Home Screen. Open it from the new icon *before* entering anyone. The Safari tab and the Home Screen app keep separate records, and Safari can erase a site's data after 7 days without a visit.
- **Android or computer:** open it in Chrome and choose Install app.

After the first visit it opens without internet. Exercise links need internet.

## Equipment levels

| Level | Need |
| --- | --- |
| 1. Phone level or goniometer | The level built into an iPhone or any free level app, a tape measure, a wall |
| 2. Add a grip tester | Grip dynamometer |
| 3. Add a handheld strength tester | Handheld dynamometer, belt for legs |

## Records, backups and more than one device

- Records sit in the browser's on-device storage (IndexedDB). There is no server, account or tracking. The page's security policy blocks it from sending data.
- Deleting the app or clearing browser data erases the records. Make a locked backup weekly.
- Backups are encrypted with a passphrase (AES-256-GCM, PBKDF2-SHA256, 600,000 rounds). A lost passphrase cannot be recovered.
- Devices do not sync. Use **Bring in a file** to combine them. The newest edit of each record wins.
- The records on the device rely on the device's own passcode and encryption. The app does not add a second lock.
- Offline storage alone does not make a program HIPAA or FERPA compliant. Check with your school.

## Changing the app

Plain HTML, CSS and JavaScript, with no build step.

- `js/logic.js`: tests, equipment levels, change limits and flags
- `js/store.js`: on-device storage, backup locking, file checks and merging
- `js/app.js`: screens and exercise lists
- `sw.js`: offline copy. **Raise `VERSION` on every release** or devices keep the old files.

Tests: `npm i playwright`, then `node tests/run.js`.

It shows change. It does not predict injury or replace an athletic trainer's judgment. Fonts: Barlow, under the SIL Open Font License (`fonts/OFL-LICENSE.txt`).
