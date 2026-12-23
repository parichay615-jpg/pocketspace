# PocketSpace PWA

PocketSpace is a small installable Progressive Web App (PWA) built with HTML, CSS and vanilla JavaScript.

## Features
- Responsive mobile-first interface
- Add, complete and delete tasks
- Quick notes with automatic local saving
- Install prompt where supported by the browser
- Service-worker caching for offline app shell
- No paid API, framework or build step required

## Run locally on Windows 11

### Option 1: VS Code Live Server
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2: Python local server
Open PowerShell in this folder and run:

```powershell
py -m http.server 8000
```

Then open http://localhost:8000 in your browser. Stop the server with Ctrl+C.

## Publish free using GitHub Pages
1. Create a public GitHub repository named `pocketspace`.
2. In PowerShell, open this folder and run:

```powershell
git init
git add .
git commit -m "First PocketSpace release"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pocketspace.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. If Git asks you to authenticate, finish the sign-in flow in your browser.

3. In GitHub, open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then save.
6. Wait for deployment. Your site URL will be:
   `https://YOUR_USERNAME.github.io/pocketspace/`

## Install on Android
Open the HTTPS GitHub Pages URL in Chrome. Use the browser menu and choose **Install app** or **Add to Home screen**. The exact wording depends on browser and device.

## Data and privacy
Tasks and notes are stored in `localStorage` on the current browser/device. They are not uploaded to a server, shared with other users, or synchronised between devices. Clearing browser site data can erase them. This starter app has no account system or cloud database.

## Updating the app
After editing files, commit and push the changes:

```powershell
git add .
git commit -m "Update PocketSpace"
git push
```

If you change the offline-cached files and need to force existing service workers to refresh their cache, increment `CACHE_NAME` in `sw.js` (for example, from `pocketspace-v1` to `pocketspace-v2`).
