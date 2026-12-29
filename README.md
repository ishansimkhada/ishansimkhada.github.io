# Ishan Simkhada: portfolio website

A free website hosted on GitHub Pages. Nothing here costs money except the domain name, which is optional.

## What's in this folder

| File or folder | What it is |
|---|---|
| `content.js` | **All the text on the site.** This is the only file you normally edit. |
| `index.html` | The design and layout (same layout as your Canva site). You rarely need to touch it. |
| `certs/` | Your certificate PDFs |
| `img/` | Your photo and certificate preview pictures |

## 1. Put the site online (free, about 10 minutes)

1. Make a free account at github.com. If your username is `ishansimkhada`, the site's free address will be `ishansimkhada.github.io`.
2. Select **New repository**. Name it exactly `<your-username>.github.io`, set it to **Public**, and create it.
3. On the new repository page, select **uploading an existing file**. Drag in **everything inside this folder** (not the folder itself), including the `certs` and `img` folders. Then select **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, set Branch to **main** and **/(root)**, then select **Save**.
5. Wait one or two minutes, then open `https://<your-username>.github.io`.

## 2. Edit the site later

1. Open `content.js` in your repository on github.com and select the pencil icon (Edit).
2. Change the text between the quotes. To add a project, certificate or involvement, copy one `{ ... }` block, paste it below and edit it. Keep the commas between blocks.
3. Select **Commit changes**. The live site updates in about a minute.

**To add a certificate:** upload the PDF into `certs/` and a preview image (a JPG screenshot works) into `img/certs/`. Then add a block to the `CERTIFICATES` list in `content.js` that points to both files.

**To swap in sharper photos:** the photos in `img/` were copied from Canva at small size. In Canva, open the Uploads panel, select the three dots on a photo, choose Download, then upload it to `img/` with the **same file name** (for example `hero-cutout.png` for the home-page photo, `edu-kmc.jpg` for Kathmandu Model College). Nothing else needs changing.

**To bring back the bright green buttons:** in `index.html`, near the top, change `--btn:#ece6d6` to `--btn:#c1ff72`.

**SEDS certificate:** its PDF is 22 MB, so the button links to Google Drive. In Drive, set that file to "Anyone with the link can view". If you'd rather host it here, upload it to `certs/` and change its `pdf:` line.

**Engineering Shorts page:** edit `SHORTS` in `content.js`. Videos and covers are in `media/` and start with `short-`.

**Shake Test page:** edit `SHAKETEST` in `content.js`. `shake-test/play.html` is the web game (ad previews switched off) and `shake-test/shake-test.apk` is the Android download. Replace both when the game is updated; the new APK must be signed with the same key and have a higher version code.

## 3. Connect your own domain (optional)

After you buy `ishansimkhada.com` (or get `ishansimkhada.com.np`):

1. In the repository go to **Settings → Pages → Custom domain**, type your domain and **Save**. GitHub adds a `CNAME` file for you.
2. At your domain provider's DNS settings, add these records:
   - Four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - One **CNAME** record for `www` pointing to `<your-username>.github.io`
3. After DNS updates (from a few minutes up to a day), tick **Enforce HTTPS** on the same Pages settings screen.

If you use Cloudflare, set those records to "DNS only" (grey cloud) while GitHub issues the HTTPS certificate.

## 4. Ads (Google AdSense)

The site runs Google AdSense auto ads with publisher ID `ca-pub-6922754696758233` (in the head of `index.html` and `privacy.html`, and in `ads.txt`). The steps below are how it was switched on, in case you ever change the ID.

1. Apply at adsense.google.com with your site address. Google gives you a publisher ID that starts with `ca-pub-`.
2. In `index.html` and `privacy.html`, find `ca-pub-XXXXXXXXXXXXXXXX` near the top. Replace it with your ID (it appears twice in each file), then delete the `<!--` line above the two tags and the `-->` line below them.
3. In `ads.txt`, replace `XXXXXXXXXXXXXXXX` with the digits of your ID (`pub-` plus the numbers, without `ca-`) and delete the `# ` at the start of the last line.
4. Commit. Then select **Verify** in AdSense.
5. Once approved, in AdSense go to **Ads → your site → Auto ads**: keep the ad load low so the portfolio stays readable, and switch off any formats you dislike (for example vignette or anchor ads).
6. In AdSense **Privacy & messaging**, turn on the European regulations consent message. The privacy page says visitors from the EEA, UK and Switzerland are asked for consent, and this is what does it.

The privacy policy is `privacy.html`, linked from the footer. Change its "Last updated" date when you edit it.

## 5. Home page layout and project pages

The small buttons on the home page are replaced by a section that shows a glimpse of every page: its pictures, a count and a few items, taken straight from `content.js`, so it stays up to date by itself.

- **Layout:** `HOME_LAYOUT` near the end of `content.js` is `"harbour"` (intro, four featured projects, then "Everything on this site"). `"deck"` is the earlier card layout; add `?home=deck` to the address to look at it.
- **Home page text:** edit `HOME` (the intro under your photo, the featured heading and the three boxes of pages) and `GLIMPSE` (the line under each page's name). The featured projects are the ones in `PROJECTS` with a `page` block, in order.
- **Engineering Projects page:** every project in `PROJECTS` with a `page: { ... }` block becomes one pane of the window on the Engineering Projects page (`#engineering-projects`); "Show the details" opens the rest. Old links like `#project-glof` open that page at the right pane. Copy one of the four blocks to add another pane. In `figs`, the numbers point at the project's `photos` list followed by its `extra` list, counting from 0.
- The Satdobato 3D replay lives in `projects/satdobato-3d/` with its own copy of three.js (MIT licence in that folder).
- **Bigger home sections:** `HOME_SHOWCASE` in `content.js` is `"board"` (projects, work and extras pinned to one cork board). `"bands"` and `"split"` are the other two designs; try them with `?show=bands` or `?show=split`.
- **Two kinds of project:** add `kind: "design"` to a project in `PROJECTS` to put it under "Designed in software"; leave it out for "Built on site". The group names are in `PROJECT_KINDS`. The board and the Projects page both use them.
