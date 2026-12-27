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

- Records sit in the browser's on-device storage (IndexedDB). There is no server, account or tracking. The page's security policy lets it reach only Google's script service, which the optional Fetch button uses. The player app can reach nothing.
- It is a training log, not a medical record. It has no place for injury history. Staff notes on a check stay with staff, and notes in a plan go to the player. Injury entries from versions before 1.5.0 stay hidden on the device, with a button to save a copy and one to erase them. Backups leave them out.
- Deleting the app or clearing browser data erases the records. Make a locked backup weekly.
- Backups are encrypted with a passphrase (AES-256-GCM, PBKDF2-SHA256, 600,000 rounds). A lost passphrase cannot be recovered.
- A backup also holds the name plans are sent under, the team settings and the equipment level. On a new device, leave **Keep sending plans as** checked to take over from the old one. Leave it off on a second person's device, or their plans will replace each other.
- Devices do not sync. Use **Bring in a file** to combine them. The newest edit of each record wins.
- The records on the device rely on the device's own passcode and encryption. The app does not add a second lock.
- Offline storage alone does not make a program HIPAA or FERPA compliant. Check with your school.

## The player app

Each player logs an arm check, what they threw and their own measurements. The app works out the day's load and shows the matching warm-up and recovery routine. It works offline and keeps everything on the phone.

**Getting numbers from players to staff**

1. On the trainer's device, open **Workload**, name the team and make the team code. Send the message it writes to the pitchers.
2. Each player installs the player app, then pastes that message into **Send**, once.
3. At the end of the day, players tap **Training complete**, see their day, and send it when it is due. You pick how often when you make the team code: once a week (the default) or every training day. An arm check at Ease off or Stop asks for a send that day, but only to a team the player shares health info with. Players can also send any time from **Send**.
4. On the trainer's device, open **Workload** and bring in the files, as many at once as you like. Bringing one in twice is safe, and a missed week catches up.

**With a team email.** Put a shared address on the Workload page before you make the team code. Players then tap once, an email opens already filled in, and they tap Send. The log is locked text in the body: the last four weeks, plus anything new. If it would pass 2,000 characters it goes as a file instead. Keep the address out of this repository.

**Without opening the emails.** The Workload page has a script to paste into the team's own Gmail account (script.google.com), once, and publish there as a web app. Paste the link it gives you into the Workload page. **Fetch new logs** then gets every locked log in one tap. Players the device knows go straight in, and new ones wait for a tap. The script gives out locked logs only, but treat the link like a password: it is kept on the device and in locked backups, and must never be in this repository. The script also keeps the last 90 days in one Drive file, `Arm care logs.txt`, for accounts that block web apps. It is in `js/inbox.js`. You can also paste several emails at once.


- The team code is a public key. It can lock a file but not open one (ECDH P-256, HKDF-SHA256, AES-256-GCM). The matching key stays on the trainer's device and in its locked backups. **Make a backup after making the code.**
- **Health sharing starts off.** A log carries throwing and plan check-offs only. Soreness, arm and body checks, measurements, routines done and notes stay on the player's phone until the player turns on **Sharing** for that team on the Send page. It then covers that day on, never earlier days, and can be turned off any time. What was already sent stays with the team. Players who sent everything before 1.5.0 start at off too, and the app tells them once.
- Turning it on takes two checks: 18 or older, and consent to share with that team. The app takes the player's word for their age. Under 18 stays off, because a parent's consent needs a signature that shows who signed, and the app can't check that.
- With sharing off, the stop and see-the-trainer messages still show on the player's phone, and the app says to tell the trainer in person. The staff app marks those days **Not shared**.
- A coach can make their own code on their own device and choose **throwing only**. Players can't turn on sharing for that code.
- The self-report notice shows during setup, once to players who already had the app, and under Privacy on the Send page. It describes what the app does. It is not legal advice, and it does not replace a school's own rules or a parent's consent. Have a lawyer read it before charging anyone.
- `remind/` holds ready-made calendar files for a daily or weekly 8 PM alert. They have no link in them, because on an iPhone a link opens Safari, which does not share its records with the Home Screen app.
- Players can make a PDF too. A PDF is not locked. It starts at throwing only, and **Everything** has to be picked each time, with a check that the player is 18 or older. The app takes the player's word for it.
- The file says which player it came from, but nothing proves it. Check the name before bringing it in.
- Players' own measurements are shown next to the trainer's and never compared with trainer baselines.
- Players who are under 18, hurt, coming back from surgery or have had a blood clot see no routines until they confirm that an athletic trainer or doctor has cleared them.
- **Catch play and mound throws are never added together.** Every entry counts in one place: catch play, drills, or off a mound (bullpen, live hitters, game). Plans, the daily log, totals, the chart, the PDF and the workload spreadsheet all keep them apart. Pitching on flat ground is catch play. For a pitcher who warmed up and never got in, the player says whether it was off a mound or on flat ground. Entries from before the app asked show as **Not marked** and stay out of both totals until the player opens that day and marks them.
- Load cut-offs and most doses are clinical judgment. Have your athletic trainer review them before a team uses this.

## Programming

The trainer app has two pages for coaches. A coach who only programs can skip the equipment questions.

- **Library:** about 240 throwing, arm care, strength, core and sprint items, plus ready-made days and weeks. Edit any of it, remove what you don't use and put it back later. An app update never overwrites a coach's changes. Add your own one at a time or as a list; a name and a folder are enough.
- **Program:** a week board for the whole staff. Fill it from a template for one pitcher or a group, repeat it, then tap any day to add, remove or swap items. A standing swap for one pitcher applies every time and also changes the app's own routines on that player's phone.
- **Recommendations:** each day shows the warm-up, recovery routine and single exercises that fit its planned throwing, by the same rules as the player's phone. They read the outings before and after that day.
- **From the screen:** one low reading offers a single light exercise and asks for a retest. When two checks in a row agree, or a large side gap shows up, the pitcher's week offers one exercise per weak area for before throwing, after throwing and Strength Block days. Nothing goes in until a coach or trainer taps to accept it. Soreness of 4 or 5 puts everything on hold. Soreness of 2 or 3, a new loss of elbow straightening or bend, or a drop of twice the usual limit gets no one-reading exercise and points to the athletic trainer. The twice-the-limit line is our judgment. When the area is back to normal, the app offers to take the work out. The reasons never leave the device, only the exercises do.
- **Balls, sets and reps:** every drill has rows with a ball, sets and reps, each picked from a drop-down. Add or remove rows, and add or remove drills in a plyo block. The throw count and planned load follow from the rows. You can change them in the library (saved plans from today on that still had the old amounts change too), in one template or one day, or for one pitcher with **Always use these for**, which applies every time that drill goes into their plan. A pitcher's own version beats the template and the library, and is left behind when their day is copied to someone else.
- **Notes on exercises:** every exercise card has **+ Add note**. A note can be for just this day (or this template), every time for one pitcher, or every time for everyone. Drills inside a plyo block and steps inside a routine take notes too. Players see a note under the exercise, and nothing at all when there isn't one. A note written for one pitcher stays with them when their day is copied to someone else or saved as a template. In a group message, notes for one pitcher are in that pitcher's locked part.
- **The ball list:** starts with Driveline's PlyoCare colors. Driveline lists them in grams, so the ounces are rounded. Change a color or weight, remove one or add your own, under **Balls** in the Library or from any ball drop-down. A change shows up everywhere the ball is used.
- **Pick-one slots:** a slot in a day can hold up to 12 choices. The player picks, the coach picks one, or the app rotates them each time the day is filled in. The player's pick comes back with their file.
- **Locks:** a coach or trainer can lock one choice for one pitcher, for a day, a few weeks or until they unlock it, with a short note. A screen exercise can lock the slots that already offer it until the weak spot is back to normal. The player sees who locked it, never the screening reason. If two people lock the same slot, the athletic trainer's lock wins (set **You are** on the Send page).
- **Tap in days:** on the week board, pick a saved day and tap it onto any pitcher's day.
- **Pitch Smart note:** a small rest-day note by age group, off unless you turn it on in Backup and settings. It also says when planned game pitches pass the daily limit for that age.
- **Cards:** a day is split into warm-up, pre-throw, throwing, post-throw, and strength and conditioning. Each exercise is a card. Tap to add one, tap a card to change it, and drag it by its dots to reorder it or move it to another part of the day. Routine steps work the same way. Arrow keys work too.
- **Duplicate:** copy any exercise, day, week or full routine and change the copy. It stays in the same folder, right after the original, and also shows under Yours. A copied day lists what is different.
- **Routines:** the steps inside a full routine can be edited, in the original or a copy. The player gets the changed version with the next plan that uses it.
- **Folders:** the library opens to folders by kind, plus Starred, Yours, See all and a search.
- **Sending:** the app writes a message that the player pastes into Arm care (**Get a plan from my coach**). It can also be sent as a file, or as one message for the group. Each plan is locked with that player's **private plan code**, so one message can go to the whole group and each player opens only their own. A player with no code yet is left out of the group message and named on the Send page; their plan can go to them alone, compressed but **not locked**. A changed or cut-off message is refused. Nothing proves who sent it.
- **Private plan codes:** the player's app makes one (nine random letters and digits, and one that catches typing slips) and sends it inside the first locked log. It belongs to the player, not to a phone, so typing it into an iPad or a new phone opens the plans there. Staff can read it, send it or replace it in **Edit profile**. Logs that carry the code land in that player's record whatever device sent them. The same initials without the code always wait for a tap. A day logged on two devices keeps both.
- **Lost phone:** give the player their code, then tap **Send their past logs** in Edit profile. The file is locked with their code and holds only the days and measurements that player had sent, never screening results or staff notes. What the player never sent can't come back, so a locked backup is still worth making.
- How it is locked: AES-256-GCM with a key made from the code by PBKDF2 (200,000 rounds). What several players share, such as the same training day, is stored once and opens for any player in that message. Names, notes to one player and swaps are only in that player's part.
- **Arm check first:** the plan is open all day and the arm check is marked to do first. A coach or trainer can turn on a setting on the Send page that keeps today's plan closed until the player enters shoulder and elbow soreness.
- **One soreness scale:** 0 perfect, 1 good, 2 noticeable, 3 see the athletic trainer, 4 no throwing until the trainer clears it, 5 stop. The arm check, the body check and the trainer's own soreness scores all use it. Sharp pain, elbow pain, numbness or tingling is a stop at any number. Scores logged earlier on 0 to 10 are kept as they were and marked "of 10".
- **Body check:** under the arm check, one tap for all good, or a 0 to 5 score for six areas before team stretch. 0 is perfect, 1 good, 2 noticeable, 3 see the athletic trainer, 4 no throwing until the trainer clears it, 5 stop. A 2 is asked about again after stretching. If it is still there, the player taps tight or sore and gets one exercise: motion for tight, light movement or light work for sore. Each area has six. One tap swaps it, and the next time that area comes back the app starts with a different one. A 4 closes the throwing part of the plan and a 5 closes the day. It never changes the arm check's own result or a trainer's screen, and it is left out of throwing-only files. The trainer sees any 3 or higher from the last 7 days and any area at 2 or higher on 3 of the last 7 body checks. That line, what 2 and 4 do, and the exercise matches are our judgment.
- **Weekly screen:** a card in the Warm-up folder. Put it on a low day in a week template and it comes back every week. The planner says so if it lands on an outing day or the day after.
- A plan never overrides the player's arm check. On a Stop there is no plan. If a player throws more than planned, the app shows the routine for the real load instead.
- A coach's plan and a trainer's plan sit side by side on the phone. If either one leaves an exercise out, it is left out of both.
- Check-offs come back in the player's file, including the throwing-only one. Checking off a throwing line also logs it, and checking off a Strength Block counts as doing one.
- **Next outing:** the player's app uses the date the player set or the next game or live day in the plan, whichever is sooner.
- **Make a library file** gives your items and templates to another coach. It has no pitchers in it. Do not upload it here if you want to keep your material private.

## Changing the apps

Plain HTML, CSS and JavaScript, with no build step.

- `js/logic.js`: tests, equipment levels, change limits and flags
- `js/share.js`: used by both apps. Loads, arm check rules, totals, file locking and team codes
- `js/store.js`: on-device storage, file checks and merging
- `js/app.js`: screens and exercise lists
- `css/theme.css`: **all colors, fonts and corner sizes for both apps.** Change this one file to restyle them.
- `css/style.css`: layout for both apps
- `js/library.js` and `js/routines.js`: exercises, routines and the rules that pick one
- `js/training.js`: throwing days, plyo blocks, bullpen scripts, sprints, circuits, lifts, core and the pick-one groups
- `js/program.js`: the rest of the library, ready-made templates, and the plan message. Used by both apps
- `js/plan.js`: the Program and Library pages
- `player/js/app.js`, `pdf.js`, `store.js`: player screens, PDF report and on-phone storage
- `sw.js` and `player/sw.js`: offline copies. **Raise `VERSION` in both on every release** or devices keep the old files.

Tests: `npm i playwright`, then `node tests/run.js`, `node tests/player.js`, `node tests/program.js`, `node tests/send.js`, `node tests/cards.js`, `node tests/details.js`, `node tests/share.js`, `node tests/split.js`, `node tests/drills.js` and `node tests/notes.js`.

It shows change. It does not predict injury or replace an athletic trainer's judgment. Font: IBM Plex Sans, under the SIL Open Font License (`fonts/OFL-LICENSE.txt`).
