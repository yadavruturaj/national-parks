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
  },
  {
    id: "yosemite",
    name: "Yosemite",
    states: ["California"],
    lat: 37.7456,
    lng: -119.5936,
    summary: "Giant granite cliffs, tall waterfalls and ancient sequoia trees.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Yosemite_-_Tunnel_View.jpg/1280px-Yosemite_-_Tunnel_View.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Yosemite_-_Tunnel_View.jpg",
      credit: "Ctdunstan, English Wikipedia",
      alt: "Yosemite Valley seen from Tunnel View, with tall granite cliffs on both sides."
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "Waterfalls are strongest in spring and can run dry by late summer.",
    crowdNote: "Summer is very busy. Weekdays in spring and fall are calmer.",
    mustSees: [
      { name: "Lower Yosemite Fall", level: "easy", note: "A short loop to the bottom of a famous waterfall." },
      { name: "Glacier Point", level: "easy", note: "A huge view of Half Dome. The road is usually open late spring to fall." },
      { name: "Mariposa Grove", level: "moderate", note: "Walk among giant sequoias. Shorter and longer loops are available." },
      { name: "Mist Trail to Vernal Fall footbridge", level: "moderate", note: "A steep but short climb to a waterfall view." },
      { name: "Half Dome", level: "hard", note: "A very long, strenuous hike. A permit is needed for the cables." }
    ],
    social: [
      { name: "Tunnel View", level: "easy", why: "The most famous view of the valley, right next to the parking area." },
      { name: "Valley View", level: "easy", why: "El Capitan and the Merced River in one picture, by the roadside." }
    ],
    airports: [
      { label: "Nearest", code: "FAT", name: "Fresno Yosemite International", drive: "about 2 hr 30 min", note: "" },
      { label: "Major", code: "SFO", name: "San Francisco International", drive: "about 4 hr 30 min", note: "" }
    ],
    driveTo: "Yosemite Valley",
    goodToKnow: "No entry reservation was required in 2026. Rules can change from year to year.",
    officialUrl: "https://www.nps.gov/yose/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "great-smoky-mountains",
    name: "Great Smoky Mountains",
    states: ["Tennessee", "North Carolina"],
    lat: 35.6856,
    lng: -83.5369,
    summary: "Misty blue ridges, forests, waterfalls and historic cabins.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Great_Smoky_Mountains_National_Park_GRSM1783.jpg/1280px-Great_Smoky_Mountains_National_Park_GRSM1783.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Great_Smoky_Mountains_National_Park_GRSM1783.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "A historic log cabin behind a wooden split-rail fence."
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "Spring has wildflowers and fall has colorful leaves. Kuwohi Road closes in winter.",
    crowdNote: "June, July and October are busiest.",
    mustSees: [
      { name: "Cades Cove Loop", level: "easy", note: "A scenic drive past meadows, old cabins and wildlife." },
      { name: "Newfound Gap", level: "easy", note: "Big views on the Tennessee and North Carolina state line." },
      { name: "Gatlinburg Trail", level: "easy", note: "A mostly flat riverside path." },
      { name: "Kuwohi observation tower", level: "moderate", note: "A short, steep paved walk to the park's highest point." },
      { name: "Alum Cave Trail to Alum Cave Bluffs", level: "moderate", note: "A longer climb with a rock arch and cliffs. Best for kids who hike." }
    ],
    social: [
      { name: "Synchronous fireflies at Elkmont", level: "easy", why: "Fireflies flash together for a short time in early summer. Entry is by lottery." },
      { name: "Sunset at Morton Overlook", level: "easy", why: "A roadside favorite for glowing mountain layers." }
    ],
    airports: [
      { label: "Nearest", code: "TYS", name: "Knoxville McGhee Tyson", drive: "about 1 hr 20 min", note: "" },
      { label: "Major", code: "ATL", name: "Atlanta Hartsfield-Jackson", drive: "about 4 hr 45 min", note: "" }
    ],
    driveTo: "Sugarlands Visitor Center",
    goodToKnow: "Laurel Falls Trail is closed for repairs. A parking tag is needed to park for more than 15 minutes.",
    officialUrl: "https://www.nps.gov/grsm/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "zion",
    name: "Zion",
    states: ["Utah"],
    lat: 37.2001,
    lng: -112.9871,
    summary: "Towering red cliffs and a narrow river canyon.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Angels_Landing_from_the_Deertrap_Mountain_Trail_%286026023069%29.jpg/1280px-Angels_Landing_from_the_Deertrap_Mountain_Trail_%286026023069%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Angels_Landing_from_the_Deertrap_Mountain_Trail_(6026023069).jpg",
      credit: "Zion National Park",
      alt: "The rock tower of Angels Landing above Zion Canyon."
    },
    bestMonths: [3, 4, 5, 9, 10, 11],
    weatherNote: "Summer is very hot, and summer storms can cause sudden floods.",
    crowdNote: "Spring break, summer and holiday weekends are busiest.",
    mustSees: [
      { name: "Zion Canyon Scenic Drive", level: "easy", note: "See the main canyon. For much of the year you ride a free shuttle." },
      { name: "Riverside Walk", level: "easy", note: "A mostly paved path along the Virgin River." },
      { name: "Pa'rus Trail", level: "easy", note: "A paved path with canyon views, good for strollers." },
      { name: "Lower Emerald Pool", level: "moderate", note: "A short hike to pools and dripping cliffs." },
      { name: "Angels Landing", level: "hard", note: "Steep, with long drop-offs. A permit from a lottery is required." }
    ],
    social: [
      { name: "The Narrows", level: "hard", why: "Hiking in the river between tall walls. Check water and flood conditions." },
      { name: "Canyon Overlook Trail", level: "moderate", why: "A short hike to a wide canyon view. Watch children near drop-offs." }
    ],
    airports: [
      { label: "Nearest", code: "SGU", name: "St. George Regional", drive: "about 1 hr 10 min", note: "" },
      { label: "Major", code: "LAS", name: "Las Vegas Harry Reid International", drive: "about 3 hr 45 min", note: "Utah is usually one hour ahead of Las Vegas." }
    ],
    driveTo: "Zion Canyon Visitor Center",
    goodToKnow: "Check the official page for trail, tunnel and permit updates before you go.",
    officialUrl: "https://www.nps.gov/zion/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "acadia",
    name: "Acadia",
    states: ["Maine"],
    lat: 44.409,
    lng: -68.2475,
    summary: "A rocky ocean coast with mountains, lakes and gentle paths.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Acadia_National_Park_ACAD0892.jpg/1280px-Acadia_National_Park_ACAD0892.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Acadia_National_Park_ACAD0892.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "The rocky coast of Acadia National Park in Maine."
    },
    bestMonths: [6, 7, 8, 9, 10],
    weatherNote: "Early fall brings colorful leaves. Many roads close in winter.",
    crowdNote: "July and August are busiest. September is calmer.",
    mustSees: [
      { name: "Cadillac Mountain summit", level: "easy", note: "Drive to a wide ocean view. Vehicle reservations apply in the busy season." },
      { name: "Carriage Roads", level: "easy", note: "Broad gravel roads with no cars, for walking and biking." },
      { name: "Ocean Path to Thunder Hole", level: "moderate", note: "A coastal walk with some steps. Keep back from the waves." },
      { name: "Jordan Pond Path", level: "moderate", note: "A loop of about 3 miles with rocks and narrow boardwalks." },
      { name: "Beehive Trail", level: "hard", note: "A steep climb with metal rungs and drop-offs." }
    ],
    social: [
      { name: "Bass Harbor Head Light", level: "moderate", why: "A lighthouse on pink rocks, loved at sunset. Parking is limited." },
      { name: "Sunrise on Cadillac Mountain", level: "easy", why: "One of the most talked-about sunrises in the country. Reserve ahead in season." }
    ],
    airports: [
      { label: "Nearest", code: "BHB", name: "Hancock County-Bar Harbor", drive: "about 20 min", note: "Small airport with few flights." },
      { label: "Major", code: "BGR", name: "Bangor International", drive: "about 1 hr 25 min", note: "" }
    ],
    driveTo: "Hulls Cove Visitor Center",
    goodToKnow: "In 2026, Cadillac Summit Road needed a vehicle reservation from May 20 to October 25.",
    officialUrl: "https://www.nps.gov/acad/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "rocky-mountain",
    name: "Rocky Mountain",
    states: ["Colorado"],
    lat: 40.3662,
    lng: -105.5612,
    summary: "High peaks, mountain lakes, elk and a road above the treetops.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rocky_Mountain_National_Park_lake_reflection.jpg/1280px-Rocky_Mountain_National_Park_lake_reflection.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Rocky_Mountain_National_Park_lake_reflection.jpg",
      credit: "National Park Service",
      alt: "Hallett Peak reflected in a still mountain lake at dawn."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "Trail Ridge Road is usually open only from late spring to mid-fall. Afternoon storms are common in summer.",
    crowdNote: "July is busiest. September is popular for elk and golden leaves.",
    mustSees: [
      { name: "Trail Ridge Road", level: "easy", note: "A scenic drive high into the mountains." },
      { name: "Bear Lake loop", level: "easy", note: "A short walk around a beautiful lake." },
      { name: "Sprague Lake", level: "easy", note: "A flat, short loop with mountain views." },
      { name: "Alberta Falls", level: "moderate", note: "A short uphill hike to a waterfall." },
      { name: "Sky Pond", level: "hard", note: "A long hike with a rock scramble beside a waterfall." }
    ],
    social: [
      { name: "Dream Lake", level: "moderate", why: "A postcard view of peaks in the water, especially at sunrise." },
      { name: "Forest Canyon Overlook", level: "easy", why: "A short paved path to a dramatic high view off Trail Ridge Road." }
    ],
    airports: [
      { label: "Nearest and major", code: "DEN", name: "Denver International", drive: "about 1 hr 45 min", note: "The closest airport with regular airline flights." }
    ],
    driveTo: "Beaver Meadows Visitor Center",
    goodToKnow: "In 2026, timed entry reservations applied from May 22 to mid-October. The high altitude can make people feel unwell.",
    officialUrl: "https://www.nps.gov/romo/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "everglades",
    name: "Everglades",
    states: ["Florida"],
    lat: 25.395,
    lng: -80.5831,
    summary: "Wide wetlands with alligators, wading birds and boat rides.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Sunrise_over_the_everglades%2C_NPSphotos_%289257919048%29.jpg/1280px-Sunrise_over_the_everglades%2C_NPSphotos_%289257919048%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Sunrise_over_the_everglades,_NPSphotos_(9257919048).jpg",
      credit: "Everglades National Park",
      alt: "Sunrise over the wetlands of the Everglades."
    },
    bestMonths: [12, 1, 2, 3, 4],
    weatherNote: "The dry winter season is best. Summer is hot and stormy with many mosquitoes.",
    crowdNote: "Late December to March is busiest.",
    mustSees: [
      { name: "Anhinga Trail", level: "easy", note: "A short boardwalk where you often see alligators and birds. Stay close to children." },
      { name: "Pa-hay-okee Overlook", level: "easy", note: "A very short boardwalk to a view over the sawgrass." },
      { name: "Gumbo Limbo Trail", level: "easy", note: "A short shady walk through a tropical forest." },
      { name: "Flamingo", level: "easy", note: "Boat tours, with chances to see manatees and crocodiles." },
      { name: "Nine Mile Pond canoe trail", level: "moderate", note: "Paddle among mangroves. Check water levels first." }
    ],
    social: [
      { name: "Shark Valley Observation Tower", level: "easy", why: "A high view over the wetlands, reached by tram or bike." }
    ],
    airports: [
      { label: "Nearest and major", code: "MIA", name: "Miami International", drive: "about 1 hr", note: "" },
      { label: "Another option", code: "FLL", name: "Fort Lauderdale-Hollywood International", drive: "about 1 hr 30 min", note: "" }
    ],
    driveTo: "Ernest Coe Visitor Center",
    goodToKnow: "Shark Valley has its own entrance, away from the main park road. Fires and water levels can cause closures.",
    officialUrl: "https://www.nps.gov/ever/index.htm",
    lastChecked: "November 2026"
  }
];
