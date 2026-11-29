# Chauhan PlayLab website

Plain HTML, CSS and a little JavaScript. No framework, no build step, no trackers, nothing loaded from other servers.
Hosting: GitHub Pages, organization `chauhanplaylab`, public repo `chauhanplaylab.github.io`.
**Live at https://chauhanplaylab.github.io** (this folder is its own git repository, separate from the game).

## Look at it on your PC

In the VS Code terminal, inside the `Website` folder:

```
python -m http.server 8000
```

Open http://localhost:8000. Stop with Ctrl+C. (Double-clicking an HTML file does not work well; use the server.)

## Update the live site

Everything in this folder is **public**. Open only the `Website` folder in VS Code, never the game project.

1. Edit the files and check them locally (above).
2. In the terminal: `git add .`, then `git commit -m "what changed"`, then `git push`.
3. Wait a few minutes and reload https://chauhanplaylab.github.io (Ctrl+F5).

## Final addresses

| Where | Field | Address |
|---|---|---|
| Play Console | Privacy policy URL | `https://chauhanplaylab.github.io/games/popsody/privacy/` |
| Play Console | Store listing website | `https://chauhanplaylab.github.io` |
| Play Console | Support e-mail | `chauhanplaylab@gmail.com` |
| Play Console (optional) | Data deletion link, if asked | `https://chauhanplaylab.github.io/games/popsody/privacy/#deletion` |
| AdMob consent message | Privacy policy URL | `https://chauhanplaylab.github.io/games/popsody/privacy/` |
| AdMob | app-ads.txt (found from the Play website) | `https://chauhanplaylab.github.io/app-ads.txt` |
| In the game (store step) | `BP_FS_GameInstance.PrivacyPolicyURL` | the privacy policy URL |
| In the game (store step) | `[Popsody.Support] SupportEmail` | `chauhanplaylab@gmail.com` |

Other pages: `/about/`, `/games/popsody/`, `/games/popsody/terms/`, `/games/popsody/support/`, `/privacy/`.

## When AdMob exists

Open `app-ads.txt`, add the exact line AdMob gives you (without `#`), commit and push. One file serves all games:
a new game under the same AdMob account needs no new line.

## At launch

Paste the store link into `assets/js/site-config.js`. The "Coming soon" label becomes a Play button.
Also change "Coming soon" on the home page game card (`index.html`).

## Before launch checklist

- [ ] **Screenshots: to replace with fresh screenshots before launch** (`games/popsody/img/screen-*.webp`, 540x960).
      The current ones are from 17 November 2026. `screen-shake` shows an AD badge on Shake (Shake is free now), and the
      caption on `screen-complete` says "restart for free" (a restart can show an ad from Level 6).
- [ ] Make a new Play feature graphic (the old one shows the old icon; it is not used here).
- [ ] Read the Privacy Policy and Terms yourself; ideally ask a lawyer, including about India's DPDP Act rules for
      users under 18. They are a careful draft, not legal advice.
- [ ] Re-read both if the game changes (new SDK, accounts, cloud save...). Update the effective date.
- [ ] In Firebase, analytics data retention must be 14 months or less (the policy says so).
- [ ] The in-game text must match: "Settings > Privacy & ad choices", Shop "Restore", ads from Level 6.

## Change the contact e-mail

The e-mail is written as plain text in the pages, so it shows without JavaScript. To change it, use VS Code
**Edit > Replace in Files** (Ctrl+Shift+H): find `chauhanplaylab@gmail.com`, replace all.

## How to add a new game

1. Copy the folder `games/_template` to `games/<game-name>` (small letters, no spaces).
2. Put its pictures in `games/<game-name>/img/` (sizes are listed in `img/README.txt`).
3. In all four pages replace `GAME_NAME`, `GAME_SLUG` (the folder name), `GAME_DESCRIPTION`, `GAME_TAGLINE`,
   `_template` and every `TODO`.
4. In each page, delete the `noindex` line and add `<link rel="canonical" href="full address of the page">`.
5. Write its privacy policy from what **that** game really does. Do not copy Popsody's claims.
6. Add the game to `assets/js/site-config.js`.
7. On the home page `index.html`, copy the block between `GAME CARD START` and `GAME CARD END`.
8. Add the four new addresses to `sitemap.xml`.
9. For its own colours, copy `assets/css/popsody.css`, edit it, and link it in the game's pages
   (also change `class="studio"` on `<body>` to the class used in that file).

## Files

| Path | What |
|---|---|
| `index.html`, `about/`, `404.html`, `privacy/` | studio home, About, not-found page, website privacy note |
| `games/popsody/` | showcase, `privacy/`, `terms/`, `support/`, `img/` |
| `games/_template/` | starting point for the next game (hidden from search engines) |
| `assets/css`, `assets/js`, `assets/fonts` | styles, Play link config, Fredoka font + its licence (OFL) |
| `assets/brand` | "CP" favicons in use; the old logo files are unused (the studio name is plain text on the pages) |
| `app-ads.txt`, `robots.txt`, `sitemap.xml`, `favicon.ico`, `.nojekyll` | root files (keep them at the root) |
