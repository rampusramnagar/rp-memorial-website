# R.P. Memorial Public School · Janardan Sewa Samiti — website (v2.0 · Bilingual Multi-Page Edition)

Multi-page, bilingual (**English | हिंदी**) school website managed entirely from **Sveltia CMS** at `/admin`.

**Language switch:** the English | हिंदी buttons sit in the top bar of every page. A visitor's choice is saved in their browser (localStorage) and applied before the page paints, so there is no flicker. First-time visitors whose phone is set to Hindi see Hindi automatically.
On every save, Netlify runs `node scripts/build.js`, which writes finished HTML into every page. Pages open instantly with no loading flash, and Google can read everything.

## What's in the folder

```
index.html          Home
legacy.html         Legacy, leadership & 15-teacher faculty directory
academics.html      Programmes, fees, calendar, results & circulars
digital-lab.html    Frugal AI & Digital Academy
ngo.html            Janardan Sewa Samiti & CSR partnerships
admissions.html     Admission steps, blog reader, inquiry form (Netlify Forms)
page.html           Renderer for custom pages created in /admin
p/<slug>.html       Custom pages, generated automatically on each deploy
js/app.js           Shared engine (header, mega menu, footer, floating bar, all sections)
js/icons.js         Built-in icon set (no icon CDN needed)
css/site.css        Styles; colours and fonts come from the Theme studio
scripts/build.js    Pre-renders all pages from content/*.json (Netlify runs it)
admin/              Sveltia CMS (index.html + config.yml)
content/            All text, images, settings: theme, site-data, pages, blogs, integrations…
images/uploads/     Photos you upload through /admin
netlify.toml        Build command, custom-page fallback, headers
```

## Saving and going live

1. **Replace the files in your GitHub repository** `rampusramnagar/rp-memorial-website` with this folder (keep the same repository so `/admin` keeps working). Easiest way: on GitHub, delete the old files, then **Add file → Upload files** and drag in everything from this folder. Commit to `main`.
2. **Netlify settings:** open Site configuration → Build & deploy. `netlify.toml` sets the build command (`node scripts/build.js`) and publish folder (`.`), so you only need to confirm Netlify isn't overriding them in the UI. Then **Deploys → Trigger deploy**.
3. **Forms:** Site configuration → Forms → make sure form detection is on. After the deploy you'll see **school-inquiry**. Add an email notification under *Form notifications*.
4. **CMS login:** go to `/admin/` and sign in with GitHub. Sveltia offers **Sign In with Token**: create a GitHub *fine-grained personal access token* with *Contents: Read and write* on this one repository. Every editor needs their own GitHub account with write access to the repository.
5. **Confirm the new build is live:** the footer of every page shows **v2.0 • Bilingual Multi-Page Edition**.
6. **Test:** send one inquiry from `/admissions.html#inquiry` and check it appears in Netlify → Forms.

## Fill these in first (all in /admin)

| Where | What |
|---|---|
| 🔌 AI, Payments & Integrations | **WhatsApp number** (turns on the floating WhatsApp button and WhatsApp form option), channel link, donation link, AI assistant, Google Analytics |
| 🏫 → Contact & Social Links | Phone, YouTube, Facebook, Instagram |
| 🏫 → Branding & Logo | Upload your logo (square PNG) |
| 🏫 → Leadership | Secretary's and Principal's names and portraits, trustees, `[Your Name]` |
| 🏫 → 📜 Legacy page → Letter | **The letter is a draft written in your voice (English and Hindi). Rewrite it in your own words before launch.** |
| 🏫 → 🎓 Faculty Directory | Each teacher's real name, photo and qualification. A card with no name shows only the subject. |
| 🏫 → Exam Results | Google Drive link or PDF per class (until then, cards say "At school office") |
| 📄 → Academics → Fees | Replace "On request" with the real fees |
| 📄 → Digital Lab → Schedule / Quizzes | Exact class timings, quiz links |
| 🏫 → Homepage → Parent Voices | Real quotes, with permission. Until you add some, the section invites families to share. |

## Photos

Starter photos are free Unsplash images loaded from Unsplash's servers, chosen to match each section (classrooms, library, science, sewing, cricket, village). Replace them with your own JPEGs in /admin as you take them. Every image sits in a fixed-ratio frame, so any upload fits without stretching:

- Banners: wide landscape, about 1920×800
- Cards & split sections: 4:3, about 1200×900
- Portraits (leaders & faculty): upright 4:5, about 800×1000
- Blog covers: 16:10, about 1600×1000

Leader and teacher portraits are deliberately **not** stock photos of strangers. They show an elegant monogram until you upload the real photo.

## Editing in two languages

- Each content file stores both languages: `{ "en": {...}, "hi": {...} }`. In /admin, switch between **EN** and **HI** at the top of an entry, or open the side-by-side view.
- **Any Hindi field left empty shows the English text**, so nothing on the site is ever blank.
- Photos, links, dates and dropdowns are shared: upload a photo once in English and it appears in Hindi too.
- Placeholder names (`[Secretary's Name]`, `[Principal's Name]`, trustees, `[Your Name]`) have no Hindi copy on purpose. Type the real name in English and it shows on both versions; add a Hindi spelling later if you like.
- Blog articles: titles and summaries are in Hindi. The first three article bodies are in English only (the admissions guide is fully in Hindi). Add Hindi bodies whenever you are ready.
- **Fast translation:** Sveltia can machine-translate a whole entry with one click if you add your own translation API key (Google, OpenAI, Anthropic and others) in its settings. Always have a fluent reader check the result.
- **Please check** the Hindi spellings of local names, especially *चनुकी–फुलवरिया रोड*.

## Everyday editing

- **Colours, fonts, corners:** 🎨 Theme & Color Studio
- **Hide a built-in section:** each page has *Hide built-in sections*
- **Add sections anywhere:** each page has *Page Builder Blocks* (Hero banner, Text + Image, YouTube / Live, Photo gallery, Table, Embed code). Choose *Top* or *Bottom*, and drag to reorder.
- **New page:** ➕ Custom Pages → Add → set a slug, e.g. `alumni-network` → it appears at `/p/alumni-network.html`. Switch on *Show in top menu* to add it to the menu.
- **Razorpay / UPI / Google Form / chatbot:** add an *Embed* block and paste the code you were given.
- **Preview before the rebuild finishes:** add `?preview=1` to any page URL to see it rendered from the latest saved content.

## Working on your own computer (optional)

```
node scripts/build.js     # pre-render pages (no npm install needed)
npx serve .               # preview at http://localhost:3000
```
Open the site through a local server, not by double-clicking the HTML files, because the pages load from `/css`, `/js` and `/content`.
