# AdRoyal — Premium Digital Ads & App Promotion

Official landing page for **addroyal.com** — a premium digital advertising and app promotion studio. AdRoyal helps apps, games, websites, and digital products grow with modern advertising campaigns, high-converting landing pages, creative visuals, and mobile-first marketing strategies.

---

## What Is This

A fully static, professional landing page built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no backend. Deploys directly to GitHub Pages.

---

## Files Included

| File | Purpose |
|------|---------|
| `index.html` | Full page structure and all sections |
| `style.css` | All styles — colors, layout, animations, responsive |
| `script.js` | Navbar, scroll animations, mobile menu, counters, form |
| `README.md` | This file |
| `CNAME` | Custom domain file (add when deploying) |

---

## Page Sections

1. **Hero** — Headline + marketing dashboard mockup (pure CSS)
2. **Stats** — 4 animated counter cards
3. **Services** — 6 digital growth service cards
4. **Campaigns** — 3 campaign type blocks with visual art
5. **Showcase** — 6 portfolio concept cards with CSS placeholder art
6. **Why Us** — 3 feature blocks with gold featured card
7. **Process** — 4-step process with icons and connectors
8. **Contact** — 3 info cards + contact form (JS alert)
9. **Footer** — Logo, links, copyright

---

## How to Deploy on GitHub Pages

### Option A — Quick Deploy

1. Create a new GitHub repository (e.g. `addroyal-landing`)
2. Upload all 4 files to the `main` branch
3. Go to **Settings → Pages**
4. Under **Source**, select `Deploy from a branch → main → / (root)`
5. Click **Save** — your site will be live at `https://yourusername.github.io/addroyal-landing`

### Option B — Custom Domain (addroyal.com)

1. Create a file named `CNAME` in your repo root:
   ```
   addroyal.com
   ```
2. Add DNS records at your domain registrar:

   | Type | Host | Value |
   |------|------|-------|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | yourusername.github.io |

3. In GitHub Pages settings, enter `addroyal.com` as the custom domain
4. Check **Enforce HTTPS** after DNS propagates (~15-30 min)

---

## How to Edit Text

Open `index.html` and search (`Ctrl+F` / `Cmd+F`) for any text you want to change and edit it directly. Sections are clearly commented:

```html
<!-- ── HERO SECTION ── -->
<!-- ── SERVICES SECTION ── -->
<!-- ── CAMPAIGNS SECTION ── -->
<!-- etc. -->
```

---

## How to Edit Colors

Open `style.css` — all colors are in the `:root` block at the top (~line 10):

```css
:root {
  --bg:     #080711;   /* Main background — dark royal */
  --bg-2:   #11101F;   /* Section alternate background */
  --purple: #7C3AED;   /* Royal purple accent */
  --gold:   #F4B942;   /* Gold accent */
  --blue:   #00D4FF;   /* Electric blue accent */
  --text:   #FFFFFF;   /* Main text color */
  --text-muted: #A7B0C0; /* Muted/secondary text */
}
```

Change any value to instantly retheme the entire site.

---

## How to Edit the Contact Email

1. In `index.html`, find `contact@addroyal.com` and replace with your actual email
2. In `script.js`, find this line and update it:
   ```js
   alert(`Thank you, ${name}!\n\nPlease contact us directly at:\ncontact@addroyal.com`);
   ```

---

## How to Add a Real Contact Form

Replace the form submit handler in `script.js` with Formspree:

```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Accept': 'application/json' },
  body: new FormData(form),
});
```

Sign up free at https://formspree.io

---

## How to Replace Preview Images

In `index.html`, find each `.showcase-preview` div in the **Showcase section**. Replace the CSS art inside with a real image:

```html
<div class="showcase-preview sc-preview--app">
  <img src="images/app-campaign.jpg" alt="App Install Campaign"
       style="width:100%; height:100%; object-fit:cover;" />
</div>
```

Create an `images/` folder in your repo and add your image files there.

---

## How to Add Analytics

In `index.html`, find the favicon placeholder comment block in `<head>` and add your analytics script below it:

```html
<!-- Cloudflare Web Analytics -->
<script defer src='https://static.cloudflareinsights.com/beacon.min.js'
  data-cf-beacon='{"token": "YOUR_TOKEN"}'></script>
```

---

## How to Add a Favicon

1. Generate at: https://realfavicongenerator.net
2. Add the files to your repo root
3. Uncomment the favicon lines in the `<head>` section of `index.html`

---

## Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, Grid, Flexbox, keyframe animations
- **Vanilla JS** — IntersectionObserver, scroll events, form handling
- **Google Fonts** — Inter + Poppins
- **Zero dependencies** — no npm, no build step, no server required

---

## License

© 2026 AdRoyal. All rights reserved.
