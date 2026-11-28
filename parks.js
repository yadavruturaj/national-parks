// All park facts live in this file.
// To add a park, copy one { ... } block, paste it at the end of PARKS and change the details.
// level is "easy", "moderate" or "hard". bestMonths uses 1 = January ... 12 = December.

const PARKS = [
  {
    id: "yellowstone",
    name: "Yellowstone",
    states: ["Wyoming", "Montana", "Idaho"],
    lat: 44.4605,
    lng: -110.8281,
    summary: "Geysers, colorful hot springs, waterfalls and wild bison.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Grand_prismatic_spring.jpg/1280px-Grand_prismatic_spring.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Grand_prismatic_spring.jpg",
      credit: "Jim Peaco, National Park Service",
      alt: "Aerial view of Grand Prismatic Spring, a blue pool ringed with orange and yellow."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "Most roads are closed to cars from about early November to mid-April.",
    crowdNote: "July and August are busiest. September is calmer.",
    mustSees: [
      { name: "Old Faithful", level: "easy", note: "Watch the famous geyser erupt from benches and boardwalks." },
      { name: "Grand Prismatic Spring boardwalk", level: "easy", note: "Walk past the park's biggest, most colorful hot spring. Hold little hands." },
      { name: "Mammoth Hot Springs terraces", level: "moderate", note: "Boardwalks with stairs around white and orange rock terraces." },
      { name: "Lamar Valley", level: "easy", note: "Spot bison and other wildlife from the car. Bring binoculars." }
    ],
    social: [
      { name: "Grand Prismatic Overlook", level: "moderate", why: "The view from above shows the full rainbow of colors." },
      { name: "Lower Falls from Artist Point", level: "easy", why: "A tall waterfall in a golden canyon, a short walk from parking." }
    ],
    airports: [
      { label: "Nearest", code: "WYS", name: "Yellowstone Airport, West Yellowstone", drive: "about 1 hr 20 min", note: "Flights are seasonal. Check that they run in your month." },
      { label: "Major", code: "BZN", name: "Bozeman Yellowstone International", drive: "about 3 hr", note: "" }
    ],
    driveTo: "Old Faithful",
    goodToKnow: "Biscuit Basin has been closed since a 2024 hydrothermal explosion.",
    officialUrl: "https://www.nps.gov/yell/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "grand-canyon",
    name: "Grand Canyon",
    states: ["Arizona"],
    lat: 36.0544,
    lng: -112.1401,
    summary: "A mile-deep canyon with huge views right from the rim.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/View_from_Mather_Point.jpg/1280px-View_from_Mather_Point.jpg",
      page: "https://commons.wikimedia.org/wiki/File:View_from_Mather_Point.jpg",
      credit: "Michael Quinn, National Park Service",
      alt: "Layered red and tan cliffs of the Grand Canyon seen from Mather Point."
    },
    bestMonths: [3, 4, 5, 9, 10, 11],
    weatherNote: "Summer is very hot, especially below the rim.",
    crowdNote: "Summer and spring break are busiest.",
    mustSees: [
      { name: "Mather Point", level: "easy", note: "The classic first view, close to the visitor center." },
      { name: "Rim Trail", level: "easy", note: "Long, mostly flat path with paved stretches. Stay close to children near edges." },
      { name: "Desert View Watchtower", level: "easy", note: "Historic stone tower with views of the Colorado River." },
      { name: "Bright Angel Trail", level: "hard", note: "Steep hike into the canyon. The climb back is the tough part." }
    ],
    social: [
      { name: "Hopi Point at sunset", level: "easy", why: "Wide open views that glow at sunset. Reached by shuttle for much of the year." },
      { name: "Ooh Aah Point", level: "moderate", why: "A short, steep hike to a very popular photo ledge." }
    ],
    airports: [
      { label: "Nearest", code: "FLG", name: "Flagstaff Pulliam", drive: "about 1 hr 50 min", note: "A tiny airport (GCN) sits near the entrance, with very limited flights." },
      { label: "Major", code: "PHX", name: "Phoenix Sky Harbor", drive: "about 4 hr 20 min", note: "" }
    ],
    driveTo: "South Rim Village",
    goodToKnow: "These details cover the South Rim. The North Rim is seasonal and still recovering from a 2025 fire.",
    officialUrl: "https://www.nps.gov/grca/index.htm",
    lastChecked: "November 2026"
  }
];
