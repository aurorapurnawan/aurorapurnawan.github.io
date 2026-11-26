# Aurora Purnawan – portfolio

A one-page site in a single file, `index.html`. There's no build step, so it runs on any free static host.

## Put it online

### GitHub Pages (simplest, since you already use GitHub)

1. On GitHub, create a new **public** repository named exactly `aurorapurnawan.github.io`.
2. Click **Add file → Upload files**, drag in `index.html` and the `assets` folder, then click **Commit changes**.
3. Open **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two, the site is live at https://aurorapurnawan.github.io

### Vercel (alternative)

1. Put these files in a GitHub repository (any name).
2. Sign in at vercel.com with GitHub, choose **Add New → Project**, import the repository and click **Deploy**. No settings are needed.
3. The site gets a free address like `your-project.vercel.app`.

## Add your screen recordings

- Put each recording in the `assets` folder with these exact lowercase names:
  - `assets/nova-demo.mp4` for Nova
  - `assets/jared-demo.mp4` for Jared (optional)
- The page finds them automatically. Until a file is there, a placeholder shows inside the phone frame.
- Optional: add a cover image with the same name, such as `assets/nova-demo.jpg`, so the phone frame shows a still before the video plays.
- `.mp4` plays in every browser. `.mov` also works, but may not play in Chrome on Windows.
- GitHub's website accepts files up to 25 MB. Raw iPhone recordings are much bigger, so convert them first (the Jared one went from 243 MB to 2.3 MB).

The Jared recording and its cover image are already included.

## Your CV

`cv.pdf` (the version without your phone number) is already included, so the "CV (PDF)" link shows up automatically. To update it, upload a new `cv.pdf` over the old one.

## Add another app

In `index.html`, copy the whole `<article class="project" id="nova">` block, change the text, and give its video a new name, such as `data-demo="assets/myapp-demo"`. Then upload `assets/myapp-demo.mp4`.

## Editing after it's live

Everything stays editable. Open any file in the repository on GitHub, click the pencil icon to edit it (or use **Add file → Upload files** to replace it), then commit. GitHub Pages republishes the site within a minute or two.
