# R.P. Memorial Public School · Janardan Sewa Samiti — Website + Visual CMS

A static website you edit visually at `/admin` (Decap CMS + Netlify Identity + Git Gateway). No build step.

## Folder structure

```
index.html              ← the website (reads content/*.json, has built-in fallback content)
netlify.toml            ← Netlify settings (no build needed)
admin/index.html        ← the CMS dashboard (open /admin/)
admin/config.yml        ← CMS fields & page builder schema
content/site-data.json  ← all homepage text, people, notices, results, custom sections
content/blogs.json      ← blog posts
content/gallery.json    ← gallery photos
images/                 ← put your photos here (see list below)
images/uploads/         ← photos uploaded through the CMS land here
```

## Go live in 15 minutes

1. **Create a GitHub repository** (e.g. `rpmps-website`) and upload this whole folder to the `main` branch.
2. **Netlify → Add new site → Import from Git** → pick the repo. Leave the build command empty and set the publish directory to `.`. Deploy.
3. **Enable login:** Site configuration → **Identity** → *Enable Identity*.
   - Registration → set to **Invite only**.
   - Services → **Git Gateway** → *Enable Git Gateway*.
4. **Invite editors:** Identity → *Invite users* → enter your email (and your uncle's or the school office's). Open the invite email, set a password, and you'll be taken to `/admin/`.
5. **Forms:** Site configuration → **Forms** → enable form detection, then redeploy once. Submissions appear under *Forms → school-inquiry*. Add an email notification under *Forms → Form notifications*.
6. In `admin/config.yml`, replace `YOUR-SITE.netlify.app` with your real address (or custom domain).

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
- **Decap only saves fields defined in `admin/config.yml`.** If you hand-edit a JSON file and add a new key, add the matching field in `config.yml` too, or the CMS will drop it on the next save.
- Local editing without Netlify: uncomment `local_backend: true` in `config.yml`, run `npx decap-server`, and serve the folder (e.g. `npx serve`).
