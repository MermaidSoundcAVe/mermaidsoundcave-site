# Mermaid SoundcAVe — website (static, Vercel-ready)

Built Dec 6 2026 from the v2 handoff spec. Plain HTML + one CSS file. No build step.

## Files
| File | What it is |
|---|---|
| `index.html` | Home — award-led hero, numbers bar, credentials, client strip, demo doors, process, "what you get", The cAVe, reviews |
| `demos.html` | Six sections, 21 playlists, commercial first |
| `about.html` | Bio, credentials, training, studio, "why Mermaid", full FAQ |
| `contact.html` | Quote form (FormSubmit) |
| `thanks.html` | After-send confirmation |
| `styles.css` | Brand palette + layout |
| `vercel.json` | Clean URLs + redirects from old Squarespace paths |
| `assets/` | Images (see below) |

## Preview locally
Double-click `index.html`. All links are relative, so it works straight from the folder.

## Deploy (preview first — NOT the live domain yet)
1. GitHub → **New repository** → name it `mermaidsoundcave-site` → Create.
2. On the empty repo page → **uploading an existing file** → drag in **everything inside this folder** (including `assets/` and `vercel.json`) → Commit.
3. Vercel → **Add New → Project** → Import that repo → Framework: **Other** → Deploy.
4. You get a `*.vercel.app` preview link. Review that. The live domain is untouched.

## Still to fill in
- **Players on `demos.html`:** each playlist card has `data-embed=""`. On Voice123: open playlist →
  SHARE PLAYLIST → copy the embed link → paste only the `demo_id=` code into that card.
  Empty cards show a "Listen on Voice123" button, so nothing is broken meanwhile.
- **Form activation:** the first real submission (from the deployed site) sends an activation email
  to AV@MermaidSoundcAVe.com. Click it once. Then test a second submission end to end.
- **Images** expected in `assets/`: `wordmark-white.png`, `hero.png` (no-bg white-suit cutout),
  `headshot.jpg`, `studio.jpg`, `art.jpg` (seashell piece — Amie chooses), `og.jpg` (share image),
  `favicon.png`. Every image fails gracefully if missing.

## ⚠️ Before pointing mermaidsoundcave.com at Vercel
1. **Email:** if AV@MermaidSoundcAVe.com routes through this domain, copy every MX / TXT record
   exactly. Test inbound mail after the switch.
2. **Pages not yet ported** — these disappear when the domain moves unless rebuilt or redirected:
   `/mermaid-garden`, `/holiday-single`, `/videos`, `/youtube`, `/new-dropdown`.
3. Re-test the form on the live domain.

## House rules (from the brand brief)
- Never write copy about Amie's art. Her line in The cAVe section is verbatim.
- Never "award-winning". Use "SOVAS 2027 nominee (ensemble)" and "VO Atlanta Commercial Team Challenge — Winner".
- Client list order is locked: Microsoft · McDonald's · Trojan · Marriott · General Motors · SharkNinja · Melitta · Ashley Furniture.
- Palette: navy #04223A, teal #11A695, mint #2DD4BF. Never orange or yellow.
