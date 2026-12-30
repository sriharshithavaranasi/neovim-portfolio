# Sri Harshitha Varanasi

This portfolio is an adaptation of Pavan Joshi’s Neovim developer portfolio template. The original MIT notice is in `LICENSE` and the font notices are in `dist/assets/fonts/OFL.txt`.

## Open the portfolio

Extract the entire ZIP and double-click **Open-Portfolio.html**. Keep the dist folder beside the launcher. The bundle includes local code, fonts, project diagrams, and a copy of the résumé. External profile links require an internet connection.

On the web, use the contents of **dist** as the static site. The homepage is `index.html` and the editor is `site/index.html`. Before sharing publicly, review the email address and the contact details in the original résumé PDF.

## Explore

Press Enter or click **enter portfolio** on the code wall. Click **:help** in the editor for a list of every section. On a phone, tap **browse +**, swipe the wheel, then tap a file.

| Control | What it does |
| --- | --- |
| Scroll, drag, j / k, or ↑ / ↓ | Browse the project wheel |
| Enter | Focus the open file for reading |
| Esc | Leave read mode, dismiss help, or cancel a command |
| h / l or ← / → | Move between a project overview and its field notes |
| ? or :help | Show the guide and file list |
| :e lumi or :cd bomma | Jump to a project |
| :whoami, :work, :beyond, :stack | Open the profile, roles, teaching and writing, or skills |
| :theme | View the eight color schemes |
| :colo indigo | Apply Indigo directly |
| :q | Return to the intro |

Finish a typed command with Enter. Use the theme button on the intro to preview schemes. The editor remembers theme choices in browsers that support local storage. Try the small worm button in the status bar. The eye and hands respond to the pointer and keys through the original animation code. No camera or microphone access is needed.

## The personal details

The animated HV mark uses one point per response in the 540-response authority bias study. The wheel rim and status graph use word lengths in project notes and portfolio copy. The code wall shows illustrative snippets written for the site. The project images are original explanations and diagrams. The GitHub profile links to the account from the résumé. No individual repository links were supplied.

## Edit and rebuild

Edit `portfolio.config.json` for projects, work history, education, contact links and skills. Edit `scripts/wall.mjs` for introductory snippets and `scripts/figures.mjs` for the project illustrations. The HV geometry is in the favicon, the two HTML headers, wheel.js and blueprint.js. The downloadable résumé is in dist.

Use a current Node.js installation and run these commands from this folder. There are no npm packages to install.

```sh
node scripts/build-data.mjs
node scripts/check.mjs
node scripts/portable.mjs
```

The first command rebuilds the data from the configuration. The second checks the modules and assets. The third regenerates the offline launcher and editor. The original optional GitHub import is available via `node scripts/build-data.mjs --fetch-github` with a signed-in GitHub CLI. It replaces the local examples and research snapshot with available public repository data. Review that content before hosting it. Run the plain build command again to restore the résumé edition.

Run `python3 serve.py` on macOS or Linux, or `py serve.py` on Windows, to preview the ES module version at [localhost](http://localhost:8767/). The local static server is optional.

The uploaded template did not include a portrait clip. Its optional face layer can be enabled by building face.webm, face.mp4 and face-track.json in dist with the included build-face.py utility and rerunning the data build. Use a web server to preview that video layer.
