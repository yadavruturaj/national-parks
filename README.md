# 🏞️ National Parks of the United States

A phone-first website that helps families plan trips to US national parks.

**Live site:** https://yadavruturaj.github.io/national-parks/

## Features
- Map with a pin for each park
- Filters: state, month of visit, and "Good for little kids"
- A page for each park: must sees with kid ratings, popular photo spots,
  best months, airports with driving times, and the official park link

It has 53 of the 63 parks: every park in the lower 48 states plus the two in Hawaiʻi.

**Coming later** (listed in a note under the park cards): Alaska's 8 parks (Denali, Gates of the Arctic,
Glacier Bay, Katmai, Kenai Fjords, Kobuk Valley, Lake Clark, Wrangell–St. Elias),
National Park of American Samoa and Virgin Islands National Park.
Many are reached only by small plane or boat, so they need a different kind of guide.

The map focuses on the lower 48 states. Zoom out, or pick Hawaii in the state filter, to see Hawaiʻi.

## How to open it
Open it from a web address, not by double-clicking `index.html`.
OpenStreetMap blocks map pictures for pages opened straight from a folder (`file://`).
- **On this computer:** start the `national-parks` preview server (`.claude/launch.json`), then go to http://localhost:5518
- **Anywhere, including phones:** the live site link above (GitHub Pages).

## Files
| File | What it does |
|---|---|
| `index.html`, `app.js` | Home page: filters, map and park cards |
| `park.html`, `park.js` | Detail page, for example `park.html?id=zion` |
| `parks.js` | All park facts |
| `common.js` | Helpers used by both pages |
| `styles.css` | Look and layout |
| `PLAN.md` | The version 1 plan |

## Add a park
Copy one `{ ... }` block in `parks.js`, paste it at the end of the list and change the details.
Use only public domain photos and credit them.
If the photo crops badly on phones, add `position` to its photo details (for example `"15% center"`)
to choose which part stays in view.

## Rules
- **Kid ratings:** Easy = strollers or short flat paths. Moderate = ages 6 and up. Hard = teens and adults.
- **Good for little kids:** at least 3 must sees are rated Easy.
- **Nearest airport:** the closest one with regular airline flights.

## About the information (November–December 2026)
- **Checked by web search:** several closures and reservation rules
  (Yellowstone, Grand Canyon North Rim, Yosemite, Laurel Falls, Acadia, Rocky Mountain,
  Arches, Glacier, Mount Rainier, Grand Teton construction, Joshua Tree, Cuyahoga Valley,
  Indiana Dunes, Shenandoah, Hawaiʻi Volcanoes, Death Valley, Sequoia, Capitol Reef, Badlands,
  Hot Springs, Kings Canyon road closure, Crater Lake trail closure, North Cascades highway,
  Haleakalā sunrise reservations, Carlsbad Caverns timed entry, Big Bend Chisos Basin,
  Mesa Verde tour tickets, Theodore Roosevelt Scenic Loop, Wind Cave elevators,
  Gateway Arch tram, Mammoth Cave tours, Dry Tortugas ferry).
- **Driving times:** typical times without traffic, rounded. The OSRM route service was tried first,
  but it overestimated by about a third (for example, Las Vegas to Zion as 3 hr 47 min instead of
  about 2 hr 45 min), so its numbers are not used.
- **Not yet checked page by page:** must sees, kid ratings, popular photo spots, best months
  and some "Good to know" notes. These come from general knowledge.
  Compare them with the official park pages.

## Credits
- Maps: [Leaflet](https://leafletjs.com) and [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- Photos: public domain images from Wikimedia Commons, credited on each park page

## Version history
- **v0.9** Last 9 easy-to-reach parks in the Midwest and East (53 in all), plus a "Coming later" note for the 10 remote parks
- **v0.8** 10 more parks in the Southwest and the Plains (44 in all)
- **v0.7** 10 more parks in the West and Hawaiʻi (34 in all)
- **v0.6** 8 more parks (24 in all), map focuses on the lower 48 states with a note about Hawaiʻi
- **v0.5** 8 more parks (16 in all), more realistic airport driving times, photo crop setting
- **v0.4.1** Friendly map message when the page is opened straight from a folder
- **v0.4** New look: photo headers, modern fonts and cards; kid ratings explained on hover or tap instead of a legend
- **v0.3** Month and little-kid filters, better map fit on phones
- **v0.2** All 8 parks and park detail pages
- **v0.1** Home page with map, state dropdown and 2 parks
