# AFTER HOURS

An installable, offline-capable personal city of curiosity, cinema, creativity and new chapters.

## Deploy

The included GitHub Actions workflow publishes the app to GitHub Pages whenever a commit reaches `main`, but only when the repository is public. It enables Pages, uploads the static app, and deploys it. Make the repository public, select **Settings → Pages → GitHub Actions** if prompted, then run the workflow from the **Actions** tab if no new commit has reached `main`.

The app needs an HTTPS address to install. On Android, open its Pages URL in Chrome and choose **Install app** or **Add to Home screen**. On iPhone or iPad, open the URL in Safari, tap **Share**, then **Add to Home Screen**.

## Offline and saved data

The app shell is cached for offline use after its first successful visit. Goals and notebook notes are stored locally in the browser on that device; they are not synced between devices. Discovery links open web searches rather than live news feeds.
