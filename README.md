# R.P. Memorial Public School · Janardan Sewa Samiti

The school website is static and runs on Netlify without a build step. Editors update the site's content and media in Sveltia CMS at `/admin/`.

## Editing the website

Open `/admin/` on the live site and use the existing **Sign In with Token** option. Editors need write access to the GitHub repository. Saving in the CMS publishes to `main` and triggers the Netlify deployment. A deploy preview can show the redesigned site before the changes are merged, but its CMS still targets `main`.

| CMS section | What to edit |
|---|---|
| Site Settings & Content → School Logo & Identity | Upload a 197×53 px (or 394×106 px) transparent PNG. |
| Site Settings & Content → Hero | Upload a wide campus photo, ideally 1600×700 px, with the main subject near the right. |
| Site Settings & Content → Leadership Cards | Confirm the two missing names; upload 400×450 px portraits and update biographies. Confirm the family story and the management and faculty entries in their sections as well. |
| Site Settings & Content → Contact, Social & Links | Add the verified school phone number, WhatsApp and social links. |
| Site Settings & Content → Notice Board, Fee Structure Table, Scholarship Rules and Exam Results | Review notices, calendar dates and fees. Upload approved public PDFs, enter verified results counters and keep private student records off the public site. |
| Site Settings & Content → Digital Academy | Paste a YouTube watch or live-stream link (or an 11-character video ID) into the single video field and revise the caption. The starter video is an educational sample, not a school broadcast. |
| Site Settings & Content → Parent & Community Voices | Add real quotes and photos only with permission. No sample quotes are attributed to people. |
| Site Settings & Content → Frequently Asked Questions | Add or edit a question and its answer. |
| Photo Gallery & Media → Life at R.P. Memorial | Upload each 600×400 px gallery image in its own labeled card. |
| Blog & School News → All Blog Posts | Click a post to change its text or its 800×600 px cover. Review the existing sample articles and hide any that aren’t ready to publish. Existing article links use `/#post-<slug>`. |

The CMS shows size guidance beside each image field. Leaving a field blank shows the labeled placeholder. The school phone, actual fees, unpublished results and real testimonials remain unset until approved information is available.

## Adding homepage sections

In **Site Settings & Content → Custom Page Sections**, add a Text + Image, YouTube Video Spotlight, Announcement Banner, or Photo Gallery block. Choose a position and optionally enter an anchor so you can link to the block from a menu. When replacing an existing navigation anchor, update its corresponding menu and footer links.

## Inquiries

Admissions and CSR use the same `school-inquiry` Netlify form, with a category identifying each submission. Open Manage and search for 'Forms'. Verify the form on the deployed site before sharing the inquiry link.

## Project files

- `index.html` and `thank-you.html`: public page shell, statically registered form and confirmation page.
- `assets/`: site styles, rendering and interactions, and vector placeholder artwork.
- `content/site-data.json`, `gallery.json`, and `blogs.json`: content read by the public site and edited by the CMS.
- `admin/config.yml`: CMS fields. Uploaded images and PDFs are stored under `images/uploads/`.

Use a local HTTP server to preview the site; opening `index.html` from disk cannot load the CMS content files.
