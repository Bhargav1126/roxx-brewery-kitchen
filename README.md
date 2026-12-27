# ROXX Brewery & Kitchen — Website

Plain HTML, CSS, and JavaScript website for **ROXX Brewery & Kitchen**, Muthukur Rd, Chintareddy Palem, Nellore, Andhra Pradesh 524003.

All editable restaurant info, menu items, and sample flags live in `shop.js`.

## Manual Steps to Push to GitHub & Enable Pages

1. Open `https://github.com/new` (signed in to your GitHub account).
2. Set **Repository name** to `roxx-brewery-kitchen` (or your preferred name).
3. Select **Public** (required for free GitHub Pages). Leave README / `.gitignore` / license **unchecked**.
4. Click **Create repository**.
5. Either drag & drop everything inside this folder (including the `img` folder) into **uploading an existing file**, **OR** run in PowerShell/CMD:
   ```powershell
   cd "D:\Websites\roxx-brewery-kitchen"
   git init -b main
   git config user.name "Bhargav1126"
   git config user.email "100176461+Bhargav1126@users.noreply.github.com"
   git add -A
   git commit -m "Initial ROXX Brewery & Kitchen website"
   git remote add origin https://github.com/bhargav1126/roxx-brewery-kitchen.git
   git push -u origin main
   ```
6. Go to **Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save**.
7. Wait 2–5 minutes and open `https://bhargav1126.github.io/roxx-brewery-kitchen/`.

## Before Going Live (once the venue approves)

1. Confirm phone number (`073373 32285` on Google Maps vs `+91 91219 73197` on Zomato) and closing time (`12:00 AM` on Google Maps vs `11:15 PM` on Zomato delivery).
2. Set `sample: false`, `endsOn: ""`, and `orderNumber: "91XXXXXXXXXX"` in `shop.js`.
3. Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
4. Replace `img/hero-brewery.jpg` and `img/craft-beer.jpg` with the venue's own approved photos.
5. Add their confirmed beer, cocktail, and alcohol menu prices if they want them listed online.
