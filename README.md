# Margot countdown

A private little dashboard for Abbey & Jonathan until Margot arrives: countdown, size by week, a daily tip, the "if she came this week" odds, growth, appointments and a checklist.

## Keeping randoms out
- It's behind a passphrase (3 words with dashes). Everything personal is encrypted in `data/private.enc.js`, so the public GitHub repo shows nothing readable.
- Hidden from Google, makes no outside requests, and "Remember on this device" doesn't store the passphrase. **Lock** logs that phone out.

## Make it live
1. **GitHub** (frigatelabs) → **New repository** → `margot-dashboard`, Public → **Create**.
2. **uploading an existing file** → drag in everything *inside* the unzipped folder → **Commit changes**.
3. **Settings → Pages** → Deploy from a branch → `main` / `(root)` → **Save**. Custom domain should show `margot.jonathanandabbey.com`.
4. **Squarespace** → Domains → jonathanandabbey.com → DNS → **Add record**: CNAME, Host `margot`, Data `frigatelabs.github.io`.
5. Wait for the green check in Pages (5–30 min), tick **Enforce HTTPS**, then open https://margot.jonathanandabbey.com.
6. On each iPhone: open it in Safari, enter the passphrase, then **Share → Add to Home Screen**.

## Changing stuff
- Countdown, size, tips and charts update themselves every day.
- Checklist ticks save on the phone you tick them on.
- New appointment, phone number, scan weight or passphrase: open `/edit.html`, unlock, edit, **Encrypt & download**, then upload the file into the repo's `data` folder. Or just ask Claude to do it.
- Preview another date: add `?date=2027-02-01` to the address.
