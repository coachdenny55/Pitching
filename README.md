# Pitcher mobility tracker and Arm care

Two web apps that share one repository. Neither has a server, accounts or tracking.

| App | Who | Address |
| --- | --- | --- |
| Pitcher mobility tracker | Athletic trainers and coaches | `https://<your-username>.github.io/<repository-name>/` |
| Arm care | Each player, on their own phone | the same address plus `player/` |

## The trainer app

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

## The player app

Each player logs an arm check, what they threw and their own measurements. The app works out the day's load and shows the matching warm-up and recovery routine. It works offline and keeps everything on the phone.

**Getting numbers from players to staff**

1. On the trainer's device, open **Workload**, name the team and make the team code. Send the message it writes to the pitchers.
2. Each player installs the player app, then pastes that message into **Send**, once.
3. Whenever you want an update, players tap **Make the file** and send it by AirDrop, text or email.
4. On the trainer's device, open **Workload** and bring in the files, as many at once as you like. Each file holds the player's whole log, so bringing one in twice is safe and a missed week catches up.

- The team code is a public key. It can lock a file but not open one (ECDH P-256, HKDF-SHA256, AES-256-GCM). The matching key stays on the trainer's device and in its locked backups. **Make a backup after making the code.**
- A coach can make their own code on their own device and choose **throwing only**. Files made for it leave out soreness, measurements, notes and routines. Players can also choose that themselves.
- Players can make a PDF too. A PDF is not locked.
- The file says which player it came from, but nothing proves it. Check the name before bringing it in.
- Players' own measurements are shown next to the trainer's and never compared with trainer baselines.
- Players who are under 18, hurt, coming back from surgery or have had a blood clot see no routines until they confirm that an athletic trainer or doctor has cleared them.
- Load cut-offs and most doses are clinical judgment. Have your athletic trainer review them before a team uses this.

## Changing the apps

Plain HTML, CSS and JavaScript, with no build step.

- `js/logic.js`: tests, equipment levels, change limits and flags
- `js/share.js`: used by both apps. Loads, arm check rules, totals, file locking and team codes
- `js/store.js`: on-device storage, file checks and merging
- `js/app.js`: screens and exercise lists
- `css/theme.css`: **all colors, fonts and corner sizes for both apps.** Change this one file to restyle them.
- `css/style.css`: layout for both apps
- `player/js/library.js` and `player/js/routines.js`: exercises, routines and the rules that pick one
- `player/js/app.js`, `pdf.js`, `store.js`: player screens, PDF report and on-phone storage
- `sw.js` and `player/sw.js`: offline copies. **Raise `VERSION` in both on every release** or devices keep the old files.

Tests: `npm i playwright`, then `node tests/run.js` and `node tests/player.js`.

It shows change. It does not predict injury or replace an athletic trainer's judgment. Font: IBM Plex Sans, under the SIL Open Font License (`fonts/OFL-LICENSE.txt`).
