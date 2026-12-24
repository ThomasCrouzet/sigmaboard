# SIGMABOARD

A parody infrastructure dashboard. It costs you IQ every second.

- `docs/index.html` is the built page: one file, no network request. GitHub Pages serves this folder.
- `src/` holds the sources. Do not edit `docs/index.html` by hand.

## Build

```
python3 src/build.py
```

## Check

```
node src/shot.js
```

This command opens the page in headless Chromium at seven sizes. It writes screenshots to `src/shots/` and prints layout overflows, console errors and network requests.

## Fonts

Lilita One, Comic Neue and Montserrat, all under the SIL Open Font License 1.1.
