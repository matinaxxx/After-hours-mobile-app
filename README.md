# AFTER HOURS

An installable, offline-capable personal city of curiosity, cinema, creativity and new chapters.

## Deploy

The included GitHub Actions workflow publishes the app to GitHub Pages whenever a commit reaches `main`. It enables Pages, uploads the static app, and deploys it. If the workflow cannot enable Pages for this repository, check **Settings → Pages** and the repository's Pages eligibility, then rerun the workflow.

The app needs an HTTPS address to install. On Android, open its Pages URL in Chrome and choose **Install app** or **Add to Home screen**. On iPhone or iPad, open the URL in Safari, tap **Share**, then **Add to Home Screen**.

## Offline and saved data

The app shell is cached for offline use after its first successful visit. Goals and notebook notes are stored locally in the browser on that device; they are not synced between devices. Discovery links open web searches rather than live news feeds.
