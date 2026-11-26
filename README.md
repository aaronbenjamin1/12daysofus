# The Advent of Us

Twelve doors, one date for each month of 2027. Door N opens at midnight Pacific on December N (1–12). The unlock check runs on the server, so changing a device's clock or reading the page source shows nothing early.

## How the alternates work

- On any month she can tap **"Not feeling it? See an alternate"**. That draws one at random from the alternate pool, and the draw is sticky: refreshing won't change it.
- She can flip between the month's plan and the alternate, then **Choose this one** (tap twice). The choice is final.
- If she picks the alternate, that month's original date joins the pool and can come up as an alternate for a later month.
- An alternate she has revealed but not decided on stays reserved for that month.

## Her private link

Set `HER_KEY` on Vercel to a secret word and send her `https://your-site/?k=THATWORD`. Only that link can open doors, reveal alternates and lock in choices. Anyone else who visits the site gets a view-only calendar, so friends can't make choices for her. Her phone remembers the key after the first visit.

## Admin page

`/admin` asks for a password and then shows all 12 months plus the 5 alternates, which is handy for showing friends. If she has started choosing and Upstash is set up, each month also shows whether she kept it or swapped it.
The password is the `ADMIN_PASSWORD` environment variable on Vercel (`dev` locally). The dates are only sent after the password is checked on the server.

## Editing

Everything is in `lib/days.js`: the 12 month dates, the alternates, the unlock days, the title text, and the wax-seal letter. Images are in `public/images/`.

## Preview locally

```
npm run dev
```

- http://localhost:3000: what she sees right now
- http://localhost:3000/?preview=dev: every door unlocked
- http://localhost:3000/?preview=dev&asOf=2026-12-05T20:00: pretend it's that moment (Pacific)

Preview mode keeps its picks separate, so testing never touches her real choices.

## Deploy to Vercel

1. Import this repo in Vercel. No build step or settings are needed.
2. Project → Settings → Environment Variables: set `HER_KEY` (her private link), `PREVIEW_KEY` (a secret word for `?preview=SECRET` testing) and `ADMIN_PASSWORD` (for the `/admin` page). Redeploy after adding them.
3. **Recommended:** Project → Storage → add **Upstash Redis** (free tier) and redeploy. Her picks are then saved on the server, so they're the same on every device and survive cleared cookies. You can see them at `https://your-site/api/choice?preview=SECRET`.
   Without it, picks and opened doors are stored only in her browser, so switching to another phone or browser, or clearing cookies, starts her fresh. Changing Wi-Fi never matters.
