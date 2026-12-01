# Aurora Purnawan – portfolio

A small static site: no build step, works on GitHub Pages.

## Files

- `index.html` – main page: headline, project cards, background, skills, contact
- `nova.html`, `jared.html`, `digitale.html`, `msa.html`, `etl-pipeline.html` – one page per project
- `styles.css` – all styling, including the readability rules (spacing, line length, colors)
- `site.js` – shows videos and the CV link once their files exist, and runs the floating contact card
- `cv.pdf` – your CV (website version, no phone number)
- `assets/` – images and screen recordings

## Updating the site

Upload changed files with **Add file → Upload files** in the repository and commit. Files with the same name are replaced. The site updates within a minute or two.

To change text, open the page on GitHub, click the pencil icon, edit the words between the tags, and commit.

## Screen recordings

Put recordings in `assets/` with these exact names. Each page finds its file automatically:

- `assets/digitale-demo.mp4` – replaces the "Demo video coming soon" frame on the Digitale page
- `assets/nova-demo.mp4` – adds a phone-frame video under the image on the Nova page
- `assets/jared-demo.mp4` – already included

Optional: a cover image with the same name (for example `assets/digitale-demo.jpg`) shows before the video plays.
GitHub's website accepts files up to 25 MB, so raw iPhone recordings need converting first.

## Typography rules used

- Body text 17–19 px, line spacing 1.5, left-aligned
- Lines kept to about 50–75 characters
- Word spacing is 3.5 times the letter spacing (`--tracking` and `--word-gap` in `styles.css`)
- Charcoal text on off-white, with a dark version that follows the visitor's device setting
- Bold for emphasis, never all capitals
- Headings 25–50% larger than body text
