# Modification notice

Modified version of Hextris, prepared 2026-12-01 for cubs-bb/soda_night.
Base revision: 3f4847d in https://github.com/Hextris/hextris.

- Added green gummy UI, berry/lime/apricot/periwinkle block rendering and mascot.
- Added English start/rules/control copy, top score display and thicker boundary.
- Added themed SVG control icons and responsive layout.
- Added game-over dialog and replay action; fixed backdrop visibility.
- Added source/license footer and license documentation.
- Removed upstream analytics, advertising, remote script injection, score reporting,
  social/app promotions, and the upstream CNAME domain configuration.
- Removed unused third-party libraries and bundled fonts; use system fonts.
- Updated manifest, metadata and favicon for Soda Night.

These changes are provided under GPL-3.0-or-later; retained third-party components
continue under their respective licenses. Copyright and license notices are not
removed by this modification notice.

## 2026-12-02

- Shortened the license page to project licensing, copyright, modification notice
  and source/license links. Full license and original notices remain unchanged.

## 2026-12-03

- Start a fresh round on page load instead of restoring the previous board and
  score. Preserve high-score history and the Enter/tap start prompt.
- Added `CNAME` for the Soda Night custom domain, sodanight.chubbybunny.site.
- Removed unused upstream images (social/share buttons, app-store badges,
  Open Graph images, old control icons and PWA icon set).
- Updated README with the live site link and deployment notes.
