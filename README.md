# Forge — set up on your phone

Forge is a web app you install from a link, so you don't need an app store.
Setup takes about 20 minutes, once. It's free, and all you need is a free GitHub account.

GitHub does two jobs here:
- **GitHub Pages** hosts the app at a link like `https://yourname.github.io/forge/`.
- **GitHub Actions** sends your daily reminder.

---

## 1. Create the repository
1. Sign up at https://github.com (free).
2. Click **+ → New repository**.
3. Name it `forge`, set it to **Public** (free Pages needs public) and click **Create repository**.

> Public means anyone with the link could see the questions. Your progress stays on your phone and is never uploaded.

## 2. Upload the files
1. On the new repository page, click **uploading an existing file**.
2. Drag in everything from the `forge` folder: `index.html`, `app.js`, `content.js`, `sw.js`, `manifest.webmanifest`, `README.md`, and the `icons` and `scripts` folders.
3. Click **Commit changes**.

## 3. Add the reminder workflow
The `.github` folder is hidden on most computers, so create this file by hand:
1. In the repository, click **Add file → Create new file**.
2. For the name, type exactly: `.github/workflows/reminder.yml`
3. Open `reminder.yml` from the folder you downloaded (inside `.github/workflows`), copy everything in it, and paste it in.
   If you can't see the folder: on a Mac, press **Cmd + Shift + .** in Finder. On Windows, go to **View → Show → Hidden items**.
4. Click **Commit changes**.

## 4. Turn on the website
1. Go to **Settings → Pages**.
2. Under *Source*, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**, and click **Save**.
3. Wait 1–2 minutes. The page will show your link, for example `https://yourname.github.io/forge/`.

## 5. Install on your phone
- **iPhone:** open the link in **Safari** → tap **Share** → **Add to Home Screen**. Always open Forge from that icon.
- **Android:** open the link in **Chrome** → tap **⋮** → **Install app** (or *Add to Home screen*).

## 6. Turn on daily reminders
1. In Forge, go to **Profile → Daily reminder → Turn on reminders**, allow notifications, then tap **Copy code**.
2. In GitHub, go to **Settings → Secrets and variables → Actions → New repository secret** and add these three:

| Name | Value |
|---|---|
| `VAPID_PUBLIC_KEY` | from `reminder-keys.txt` |
| `VAPID_PRIVATE_KEY` | from `reminder-keys.txt` |
| `PUSH_SUBSCRIPTION` | the code you copied from Forge |

3. Test it: go to **Actions → Daily reminder → Run workflow**. A notification should arrive within a minute.

After that, the reminder comes every day at about **6:45 pm** (7:45 pm in summer).
To change the time, edit the `cron` line in `.github/workflows/reminder.yml`. The time there is in UTC, which is Toronto time + 5 hours in winter.

**Keep `reminder-keys.txt` private. Don't upload it.** If a new phone or reinstall stops the reminders, repeat step 6.1 and update `PUSH_SUBSCRIPTION`.

---

## Changing the course
Each unit is its own file in the `units` folder (for example `units/05-welding.js`); the order they appear in the app is the order of the `<script>` lines in `index.html`. To fix a question, open its unit file on GitHub, click the ✏️ pencil, edit and commit. Phones pick up the change the next time Forge is opened online.

- In the app, **Profile → Expert review → Copy course** copies every question and answer as text, so you can send it to a reviewer.
- **Copy flags** copies only the questions you flagged during lessons.

When you change files, also bump the `CACHE` name at the top of `sw.js` (for example `forge-v2.0.1`). That makes sure phones load the new version.

## Your progress
Progress is saved on your phone only. Use **Profile → Backup → Copy backup** now and then (paste it into your notes app). Use **Restore** on a new phone.
