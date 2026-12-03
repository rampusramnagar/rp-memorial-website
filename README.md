# R.P. Memorial Public School · Janardan Sewa Samiti — Website + Visual CMS

A static website you edit visually at `/admin/` with Sveltia CMS and GitHub. No build step.

## Folder structure

```
index.html              ← the website (reads the JSON files below, has built-in fallback content)
admin/index.html        ← the CMS dashboard (open /admin/)
admin/config.yml        ← CMS fields & page builder schema
site-data.json          ← all homepage text, people, notices, results, custom sections
blogs.json              ← blog posts
gallery.json            ← gallery photos
images/                 ← put your photos here (see list below)
images/uploads/         ← photos uploaded through the CMS land here
```

## Sign in to the CMS

Open `/admin/` on the deployed site and choose **Sign In with Token**. Follow the prompt to create a GitHub personal access token for `rampusramnagar/rp-memorial-website`. Editors need write access to the repository to save changes to `main`.

To manage the school's inquiry form and its notifications, open Manage and search for 'Forms'.

## Things to fill in first (all from /admin)

| Where in /admin | What to replace |
|---|---|
| Contact, Social & Links | Phone, **WhatsApp number** (digits only, e.g. `919876543210`), WhatsApp channel URL, YouTube/Facebook/Instagram, Google Drive results folder |
| Family Legacy Story + Leadership Cards | `[Father's Full Name]`, `[Secretary Uncle's Full Name]` |
| Governing Committee & Faculty | All `[Name]` placeholders |
| Exam Results & Marksheets | Google Drive folder link per class (Share → *Anyone with the link* → Viewer) |
| Digital Academy | **YouTube Video ID** (11 characters after `v=`), or a **Channel ID** (`UC…`) to show your live stream automatically; quiz Google Form URL |

The starter notices, calendar dates and blog posts are **sample content**: please review and edit them before launch.

## Photos to add to `images/`

`logo.png` (square), `hero-campus.jpg`, `uncle-ram-pratap.jpg`, `father-chairman.jpg`, `secretary-uncle.jpg`, `ai-lab.jpg`, `ngo-women-skill.jpg`, `ngo-scholarships.jpg`, `ngo-awareness.jpg`, `campus-life.jpg`, `sports-day.jpg`, `assembly.jpg`

Until a photo exists, a branded navy-and-gold placeholder appears automatically. Photos uploaded through the CMS go to `images/uploads/` instead, and either location works.
Tip: keep photos under ~400 KB (1600px wide JPG) so the site stays fast on village mobile data.

## Page Builder (custom sections)

In **/admin → Homepage → Custom Page Sections** click *Add* and pick a type:

- **Text + Image**: story block with markdown text, image left/right, optional button
- **YouTube Video Spotlight**: a featured video
- **Announcement Banner**: a coloured strip with a call-to-action
- **Photo Gallery**: a separate album (e.g. *Annual Day 2027*)

Each section has a **Position** dropdown (After Hero, After Academics, Before Blog, etc.) so you decide where it appears.

## Good to know

- Every CMS save is a Git commit, so Netlify redeploys automatically and changes go live in about 30 to 60 seconds.
- Blog posts are shareable: each opens at `yoursite/#post-<slug>`, and the article has a *Share on WhatsApp* button.
- Opening `index.html` directly from your computer works too (it uses the built-in fallback content). The form only submits once the site is deployed on Netlify.
- **The CMS only saves fields defined in `admin/config.yml`.** If you hand-edit a JSON file and add a new key, add the matching field to the config too.
