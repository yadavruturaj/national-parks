# 🏞️ National Parks of the US: Plan (version 1)

## What it is
A free, phone-first website that helps families plan trips to US national parks.
It will be on GitHub Pages, so anyone can view it, just like Light the Way.

## Who it's for
Parents planning trips with children, often busy and browsing on a phone.

## User stories
- As a parent, I want to pick a state and see its parks on a map, so I can find parks near me.
- As a parent, I want to see how kid-friendly each must see is, so I don't plan a hike my kids can't do.
- As a planner, I want the best months and nearest airports for each park, so I can book flights at the right time.

## Rules
| Topic | Decision |
|---|---|
| Parks | The 63 official National Parks. Start with **8**, add the rest later |
| Kid rating | 🟢 **Easy**: strollers or short flat paths · 🟡 **Moderate**: ages 6+ · 🔴 **Hard**: teens and adults. A **legend** explains this on every page |
| Best months | Based on good weather, plus a short note about crowds |
| Airports | Nearest airport + nearest major airport, each with driving time |
| Must sees | 3 to 5 most important spots per park, each with a kid rating |
| 📸 Loved on social media | 1 to 2 of the most photographed and shared spots per park (e.g. Tunnel View in Yosemite). Picked from "most photographed" lists, travel guides and popular hashtags. **Text only, no pictures.** Only spots inside the park, or clearly marked as nearby |
| Photos | Only **public domain** images (free for anyone to use) from NPS or Wikimedia Commons, each credited |
| Language | English only for now |

## Starter parks (8)
Yellowstone, Grand Canyon, Yosemite, Great Smoky Mountains, Zion, Acadia, Rocky Mountain, Everglades

## Edge cases (kept simple)
- Parks that cross state lines, like Yellowstone, show up under every state they're in.
- States with no national park show a friendly message.
- Each park links to its official NPS page and shows a "Last checked" date, in case details change.

## Out of scope for version 1
No logins, bookings, live weather, reviews, offline mode or other languages.

## Pages and layout
1. **Home page**
   - A short welcome + the kid-rating legend
   - An interactive US map with a pin for each park. Tap a pin to see a preview card
   - A state dropdown to show only one state's parks
   - Park cards below the map, each with a photo, name, states and best months
2. **Park detail page** (one template reused for every park)
   - A large photo with a credit
   - Must sees with kid ratings
   - 📸 Loved on social media, with a one-line note explaining the label
   - Best months, shown as a 12-month color bar
   - Airports with driving times
   - A link to the NPS page + a "Last checked" date

## How it's built (in plain words)
- **Plain HTML, CSS and JavaScript**, with no build step, so every line is readable.
- **All park facts live in one file** (`parks.js`). Adding a park means adding one block of text there.
- **Map:** Leaflet + OpenStreetMap. Both are free and need no sign-up.
- **Its own GitHub repo**, with a commit for each feature and version tags.

## Quality
- Phone first: big buttons that are easy to tap and a simple layout
- Accessible: alt text on images (a short description screen readers can read aloud), good color contrast, works with large text
- Online only

## Ideas to make it more user-friendly
- **Version 1:** an always-visible legend, plus filters for "🟢 Good for little kids" and "Visit in [month]"
- **Later:** a "Compare 2 parks" view, a ⭐ favorites list, search by airport, and the remaining 55 parks

## Release steps
1. **v0.1**: layout + map + 2 parks, to check the design works
2. **v0.2**: all 8 parks + detail pages
3. **v0.3**: filters + legend polish
4. **v1.0**: phone and accessibility check, then publish on GitHub Pages
