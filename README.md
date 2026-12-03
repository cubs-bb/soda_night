# Soda Night

A browser puzzle game based on Hextris, with a matcha-and-berry gummy theme.

**Play online:** https://sodanight.chubbybunny.site/

## Run locally

Requires Python 3 and a modern browser; no build step or package installation.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/. Serve this directory as static files for hosting.

## How to play

- Click or press Enter to start. On touch devices, tap to play.
- Left/right arrows (or A/D): rotate. On touch devices, tap either side.
- Hold Down (or S) to drop faster. Space/P: pause or resume.
- Connect at least three blocks of the same color. Keep the stack inside the hexagon.

## Source and version

Source: https://github.com/cubs-bb/soda_night

The `soda-night-v1.0.0` tag identifies the initial prepared release. Keep the source
for each published version accessible.

## Deployment

The `main` branch is published with GitHub Pages at
https://sodanight.chubbybunny.site/. The custom domain is set in `CNAME`. Pushing to
`main` updates the live site; there is no build step.

## License

This modified game is distributed under GNU GPL version 3 or, at your option,
any later version. See LICENSE.md and license.html. The original license text and
copyright notice are retained. Third-party components retain their own licenses;
see THIRD_PARTY_NOTICES.md and licenses/.

Original Hextris: Copyright (C) 2018 Logan Engstrom.
Original project authors: Logan Engstrom, Garrett Finucane, Noah Moroze, Michael Yang.
Original source: https://github.com/Hextris/hextris

Modified for the cubs-bb Soda Night project on 2026-12-01. This is a modified version,
not an official Hextris release. See CHANGES.md. No warranty is provided, including
merchantability or fitness for a particular purpose, to the extent permitted by law.

## Data and network behavior

High scores remain in browser local storage. Refreshing clears the current round
and returns to the start screen with an empty board and zero score. A first-visit cookie is
used locally. No ads, analytics, remote score submission, remote fonts, or remote
script loaders are included. Footer links navigate to the source repository or
local license page. Do not commit credentials or player data.
