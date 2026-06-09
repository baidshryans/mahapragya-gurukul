# Mahapragya Gurukul — website & prospectus

A day-boarding school in Ludhiana. Green/white identity; Fraunces + Inter on the web,
Cambria + Calibri in the prospectus.

## What's in this folder

**Website (open `index.html` to preview):**
- `index.html` — Home
- `about.html` — About, vision, the meaning of the name, founder's message
- `academics.html` — NEP-2020 stages, curriculum, the Gurukul Way
- `admissions.html` — process, fees, prospectus download
- `gallery.html` — campus photo gallery
- `contact.html` — contact details, map, enquiry form
- `styles.css` — shared stylesheet (do not rename)
- `site.js` — shared script (do not rename)

**Prospectus:**
- `Mahapragya-Gurukul-Prospectus.pptx` — editable, A4 portrait (210×297mm), 10 pages
  (incl. a "Why families choose us" page)
- `Mahapragya-Gurukul-Prospectus.pdf` — print/share-ready export of the same

Keep every file in one folder so the relative links and the prospectus download keep working.

## Hosting
Any static host works (Netlify, Vercel, GitHub Pages, cPanel, etc.). Upload the whole
folder; no build step or server code is required.

## Before you go live — replace the placeholders
Search the HTML files for the word `CONFIRM`. Items to set:
- Board affiliation (CBSE or other) — academics.html, admissions.html
- Final fee amounts (the `₹ —` cells) — admissions.html and prospectus page 8
- Exact daily timings — academics.html, prospectus page 5
- Grades open at launch and age cut-off — admissions.html
- Office hours — contact.html
- Founder / principal name, title and photo — about.html, prospectus page 2
- Document checklist for admission — admissions.html
- "Why choose us" cards — the last three (Well-Rounded Personalities, Neo Gurukul,
  Individual Attention) use draft wording where the original site text was cut off in
  the screenshot. Verify against your live copy. Home page + prospectus page 4.

## Photos
- Website: create an `images/` folder and swap the placeholder tiles in `gallery.html`,
  the six "Why choose us" cards on the home page, and the photo blocks on
  about/academics/contact. Each placeholder has a code comment with the recommended size.
- Prospectus: replace the dashed "Add a photo" boxes on pages 2, 5, 8 (×2) and 10.

## Enquiry form
The form on `contact.html` is front-end only. Connect it to your admissions inbox
(e.g. Formspree, or your own backend) before launch — set the form's action/handler
and remove the demo note.

## Contact details already set
- Address: Hambran Road, Phagla, Ludhiana – 142027
- Phone: +91 89093 46041
- Email: info@mahapragyagurukul.com

Note: figures are framed as the school's plans/commitments (e.g. "1:15 planned ratio",
"Inaugural session 2026–27"), appropriate for a new school. Adjust as your details firm up.
