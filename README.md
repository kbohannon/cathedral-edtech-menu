# Cathedral EdTech & Library Menu — Teacher Quick-Card & Booking Portal

A calm, ultra-fast, zero-dependency static web portal created for **Mrs. Krista Bohannon**, High School Librarian & EdTech Coach at **Cathedral High School** (Indianapolis, IN — `kbohannon@gocathedral.com`), in partnership with the **Indianapolis Public Library (IndyPL)**.

Built to be scannable between bells on desktop or iPad, the portal gives faculty self-serve 5-minute Canvas & AI quick-cards, an inviting boutique Library Collaboration Menu, and 1-click 15-minute coaching bookings.

## Included Features

1. **5-Minute Visual "Quick-Card" Recipe Library (12 Cards)**
   - Instant keyword search + 6 category filter pills (*All*, *Canvas LMS*, *AI Literacy (CTRL+THINK)*, *Google LTI & Studio*, *Library & IndyPL*, *Classroom Quick Wins*).
   - Clicking any card opens a clean modal with numbered exact click-paths, **Mrs. Bohannon's Pro Tip**, **Common Gotcha to Skip**, a **Print 1-Page Quick-Card** button (`@media print` formatted for US Letter), and a **Book a 15-Min Walkthrough for This** button that pre-fills the booking builder.

2. **The Library Collaboration Menu (Boutique Café Layout)**
   - Three clear tiers: **Appetizers (10–15 Min)**, **Main Courses (1–2 Class Periods)**, and **Specials & Campus Joy**.
   - Every item includes an **Order This for My Class →** button that jumps straight to the booking builder with the topic pre-filled.

3. **1-Click "Book Mrs. Bohannon" Coaching & Collab Builder**
   - Captures Teacher Name, Department, Request Type, Preferred Date, Preferred Period (Before School 7:30 AM through After School 3:15 PM), and Notes.
   - Zero-backend actions:
     - **Open Pre-Filled Email** (`mailto:kbohannon@gocathedral.com`)
     - **Create Google Calendar Invite** (pre-filled date, period time in `America/Indiana/Indianapolis`, details, and `kbohannon@gocathedral.com` invited)
     - **Copy Request to Clipboard**

4. **This Week's Pop-Up PD & Open-Gym Schedule Banner + Edit Mode**
   - Highlights upcoming weekly Pop-Up PD & Tech Open-Gym drop-in times right at the top.
   - Discreet **Mrs. Bohannon Edit Mode** button in the footer saves custom weekly sessions and office hours to `localStorage` in seconds.

## Quick Launch (macOS)

Double-click **`Launch Teacher Portal.command`** to start a local static server on **port 8773** and automatically open `http://localhost:8773` in your default browser.

Or run directly from Terminal:

```bash
cd /Users/kbohannon/.gemini/antigravity/scratch/cathedral-edtech-menu
python3 -m http.server 8773
```

## Files

- `index.html` — Semantic page structure, modals, and booking form
- `styles.css` — Cathedral High School brand system (`#00205B` Navy, `#C6922C` Gold, `#FAF8F4` Alabaster, `#1F4030` Library Emerald) + 1-page print stylesheet
- `data.js` — All 12 quick-card recipes, 11 café collaboration menu items, period times, and default weekly schedule
- `app.js` — Search/filter engine, modal & print controller, pre-fill booking actions, and `localStorage` schedule editor
- `Launch Teacher Portal.command` — One-click macOS launcher (port `8773`)
