# 🎄 Christmas Card List

A simple, festive page where friends and family add their mailing address for your Christmas cards. It shows one question per screen, and every entry lands in a private Google Sheet that only you can see.

**The screens:** Welcome → Your name → Name on the envelope and who's in the household → Mailing address → Optional email, phone and a note → Envelope preview → Thank you

## What it asks for, and why

Before building this I looked at Postable's address collector, Joy's holiday-card guide, ready-made Google Forms and Jotform templates, Avery's addressing tips and web.dev's address-form best practices. They mostly agree:

| Field | Why |
| --- | --- |
| First and last name | So you know who sent it |
| **Name on the envelope** | "The Smith Family" vs. "Jane & Mike Smith". Tap-to-fill suggestions make it quick. |
| Household members (optional) | So you can write a personal note inside, kids and pets included |
| Street, apt, city, state, ZIP, country | Uses the browser's address autofill so phones fill it in with one tap |
| Email and phone (optional) | Only used if a card comes back undelivered |
| Note (optional) | People like leaving a "Merry Christmas!" |

It also includes things those sources recommend:
- **One household per entry.** "Add another household" lets one person also submit Grandma's address.
- **Review before sending.** The address appears on a mock envelope, so typos stand out.
- **Privacy line up front.** It says the address only goes on your card list.
- **Ready-to-print labels.** The sheet's "Mailing label" column already has each address formatted for an envelope, for mail merge or Avery labels.
- **Spam protection.** A hidden field catches bots, which matters once the link is on Facebook.

## Setup (about 10 minutes)

### 1. Make the Google Sheet (where the addresses go)
1. Go to [sheets.new](https://sheets.new) and name it something like "Christmas Card List".
2. Choose **Extensions → Apps Script**.
3. Delete what's in `Code.gs`, paste in all of [`google-apps-script.gs`](google-apps-script.gs), and click 💾 **Save**.
4. Click **Deploy → New deployment**. Click the ⚙️ gear, pick **Web app**, then set:
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Click **Deploy** and **Authorize access**. Google will warn that the app isn't verified, because you wrote it yourself. Choose **Advanced → Go to (project name) → Allow**.
6. Copy the **Web app URL**. It ends in `/exec`.

> "Anyone" only means anyone can *add* a row. Nobody but you can see the sheet.

### 2. Connect the page
At the bottom of [`index.html`](index.html), fill in:
```js
const SCRIPT_URL = "https://script.google.com/macros/s/…/exec";
const FROM = "Nathan, Kobe, Khloe & Miss Piggy";   // how you sign off
```

### 3. Put it online
This repository is public, so GitHub Pages is free:
1. On GitHub, open the repository's **Settings → Pages**.
2. Under **Source**, pick **Deploy from a branch**, choose the branch that has this `holiday-cards` folder (`claude/relaxed-cerf-jo2b4l`, or your default branch once you merge it) and `/ (root)`, then click **Save**.
3. After a minute the page is live at **https://ntetzlaff2-sketch.github.io/iPhone-Duo/holiday-cards/**

Your addresses never end up in this public repository. They live only in your Google Sheet.

### 4. Share it
Post the link on Facebook. The preview shows a festive card that reads "🎄 Can we send you a Christmas card?" If the preview looks old or blank, paste the link into Facebook's [Sharing Debugger](https://developers.facebook.com/tools/debug/) and click **Scrape Again**.

## Testing
With `SCRIPT_URL` empty, the page runs in preview mode: you can click through every screen and nothing is saved. After you connect it, send one test entry and check that a row appears in your sheet's **Addresses** tab.

If you change the script later, publish the change with **Deploy → Manage deployments → ✏️ Edit → Version: New version**. That keeps the same URL.
