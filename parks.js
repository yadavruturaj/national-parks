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
      { label: "Nearest", code: "WYS", name: "Yellowstone Airport, West Yellowstone", drive: "about 1 hr", note: "Flights are seasonal. Check that they run in your month." },
      { label: "Major", code: "BZN", name: "Bozeman Yellowstone International", drive: "about 2 hr 45 min", note: "" }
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
      { label: "Nearest", code: "FLG", name: "Flagstaff Pulliam", drive: "about 1 hr 30 min", note: "A tiny airport (GCN) sits near the entrance, with very limited flights." },
      { label: "Major", code: "PHX", name: "Phoenix Sky Harbor", drive: "about 3 hr 30 min", note: "" }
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
      { label: "Major", code: "SFO", name: "San Francisco International", drive: "about 4 hr", note: "" }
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
      { label: "Nearest", code: "TYS", name: "Knoxville McGhee Tyson", drive: "about 1 hr", note: "" },
      { label: "Major", code: "ATL", name: "Atlanta Hartsfield-Jackson", drive: "about 3 hr 45 min", note: "" }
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
      { label: "Nearest", code: "SGU", name: "St. George Regional", drive: "about 1 hr", note: "" },
      { label: "Major", code: "LAS", name: "Las Vegas Harry Reid International", drive: "about 2 hr 45 min", note: "Utah is usually one hour ahead of Las Vegas." }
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
      { label: "Major", code: "BGR", name: "Bangor International", drive: "about 1 hr 10 min", note: "" }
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
  },
  {
    id: "grand-teton",
    name: "Grand Teton",
    states: ["Wyoming"],
    lat: 43.7904,
    lng: -110.6818,
    summary: "Jagged peaks rising straight up from lakes, rivers and sagebrush.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Snake_River_Overlook_%2832804892492%29.jpg/1280px-Snake_River_Overlook_%2832804892492%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Snake_River_Overlook_(32804892492).jpg",
      credit: "Grand Teton National Park, National Park Service",
      alt: "Snowy Teton peaks glowing pink at dawn above dark pine trees."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "Snow can linger into June. Teton Park Road closes to cars from about November to April.",
    crowdNote: "July and August are busiest. September brings fall colors and fewer people.",
    mustSees: [
      { name: "Jenny Lake", level: "easy", note: "Paved paths by the visitor center. A boat shuttle crosses the lake in summer." },
      { name: "Hidden Falls and Inspiration Point", level: "moderate", note: "Take the boat across Jenny Lake, then climb a short, rocky trail to the falls." },
      { name: "Oxbow Bend", level: "easy", note: "A roadside turnout with mountain reflections. Look for moose and otters." },
      { name: "String Lake", level: "easy", note: "Shallow, calm water that's popular for wading and picnics." }
    ],
    social: [
      { name: "Mormon Row barns", level: "easy", why: "Old wooden barns in front of the Tetons, among the most photographed barns in the country." },
      { name: "Schwabacher Landing", level: "easy", why: "Calm beaver ponds mirror the mountains, especially at sunrise." }
    ],
    airports: [
      { label: "Nearest", code: "JAC", name: "Jackson Hole Airport", drive: "about 20 min", note: "The only commercial airport inside a US national park." },
      { label: "Major", code: "SLC", name: "Salt Lake City International", drive: "about 5 hr", note: "" }
    ],
    driveTo: "Jenny Lake",
    goodToKnow: "2026 construction affects the Taggart Lake trailhead, Death Canyon Road and the road near the Moose entrance. Expect delays.",
    officialUrl: "https://www.nps.gov/grte/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "joshua-tree",
    name: "Joshua Tree",
    states: ["California"],
    lat: 33.8734,
    lng: -115.9010,
    summary: "Twisty Joshua trees and giant boulders kids love to scramble on.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Joshua_Tree_National_Park_%2814266992010%29.jpg/1280px-Joshua_Tree_National_Park_%2814266992010%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Joshua_Tree_National_Park_(14266992010).jpg",
      credit: "Joshua Tree National Park, National Park Service",
      alt: "A large tan boulder in front of desert dotted with Joshua trees and rocky hills."
    },
    bestMonths: [2, 3, 4, 10, 11],
    weatherNote: "Summer days are dangerously hot, often over 100°F. Winter nights can drop below freezing.",
    crowdNote: "Spring weekends and holidays are busiest. Entrance lines can be long.",
    mustSees: [
      { name: "Hidden Valley", level: "easy", note: "A 1-mile loop among boulders, great for little climbers." },
      { name: "Barker Dam", level: "easy", note: "A flat 1.1-mile loop to a small old dam. Look for bighorn sheep." },
      { name: "Cholla Cactus Garden", level: "easy", note: "A short path through fuzzy-looking cactus. Don't touch: the spines stick hard." },
      { name: "Skull Rock", level: "easy", note: "A boulder that looks like a skull, right next to the road." },
      { name: "Ryan Mountain", level: "hard", note: "A steep 3-mile round trip with views over the whole park." }
    ],
    social: [
      { name: "Arch Rock", level: "easy", why: "A natural rock arch on a short trail, famous for night sky photos." },
      { name: "Keys View at sunset", level: "easy", why: "A paved overlook with huge views over the Coachella Valley." }
    ],
    airports: [
      { label: "Nearest", code: "PSP", name: "Palm Springs International", drive: "about 50 min", note: "" },
      { label: "Major", code: "LAX", name: "Los Angeles International", drive: "about 2 hr 30 min", note: "Often much longer in Los Angeles traffic." }
    ],
    driveTo: "Joshua Tree Visitor Center",
    goodToKnow: "There's no water in most of the park, so bring plenty for everyone. The 49 Palms Oasis Trail closes June 1 to September 30 because of heat.",
    officialUrl: "https://www.nps.gov/jotr/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "olympic",
    name: "Olympic",
    states: ["Washington"],
    lat: 47.8021,
    lng: -123.6044,
    summary: "Mossy rain forests, wild beaches and snowy mountains in one park.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Hoh_Rainforest%2C_mossy_log_tree_NPS_Photo_%2816680304244%29.jpg/1280px-Hoh_Rainforest%2C_mossy_log_tree_NPS_Photo_%2816680304244%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Hoh_Rainforest,_mossy_log_tree_NPS_Photo_(16680304244).jpg",
      credit: "Olympic National Park, National Park Service",
      alt: "Thick green moss covering fallen logs and tree roots in the Hoh Rain Forest."
    },
    bestMonths: [7, 8, 9],
    weatherNote: "Rain is common most of the year. July to September is driest. Hurricane Ridge gets deep snow in winter.",
    crowdNote: "Summer is busiest, especially at Hurricane Ridge and the Hoh Rain Forest. Arrive early.",
    mustSees: [
      { name: "Hall of Mosses, Hoh Rain Forest", level: "easy", note: "A flat 0.8-mile loop under trees draped in moss." },
      { name: "Hurricane Ridge", level: "easy", note: "Drive up to meadows with mountain views. Short paved paths start at the parking area." },
      { name: "Lake Crescent", level: "easy", note: "A deep, clear blue lake with picnic spots along the shore." },
      { name: "Marymere Falls", level: "moderate", note: "A forest trail to a tall waterfall. The last part has steep stairs." },
      { name: "Rialto Beach", level: "moderate", note: "Walk the beach to Hole-in-the-Wall. Check the tide times: you can only reach it at low tide." }
    ],
    social: [
      { name: "Ruby Beach", level: "easy", why: "Sea stacks and piles of driftwood, a short walk from the parking lot." },
      { name: "Sol Duc Falls", level: "moderate", why: "A waterfall that splits into several streams, 1.6 miles round trip." }
    ],
    airports: [
      { label: "Nearest and major", code: "SEA", name: "Seattle-Tacoma International", drive: "about 2 hr 30 min to 3 hr", note: "Some routes use a car ferry across Puget Sound." }
    ],
    driveTo: "Port Angeles",
    goodToKnow: "The park is huge and no road crosses the middle. Plan one area per day. Hurricane Ridge has few services since its lodge burned in 2023.",
    officialUrl: "https://www.nps.gov/olym/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "glacier",
    name: "Glacier",
    states: ["Montana"],
    lat: 48.7596,
    lng: -113.7870,
    summary: "Turquoise lakes, waterfalls and one of America's most famous mountain roads.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Glacier_National_Park_Wild_Goose_Island_4295.jpg/1280px-Glacier_National_Park_Wild_Goose_Island_4295.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Glacier_National_Park_Wild_Goose_Island_4295.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Wild Goose Island in blue St. Mary Lake, with tall mountains on both sides."
    },
    bestMonths: [7, 8, 9],
    weatherNote: "Going-to-the-Sun Road usually opens all the way only in late June or July, and closes in mid-October.",
    crowdNote: "July and August are very busy. Early September is calmer.",
    mustSees: [
      { name: "Going-to-the-Sun Road", level: "easy", note: "A famous scenic drive with lots of pullouts. Vehicles over 21 feet long can't drive the middle section." },
      { name: "Trail of the Cedars", level: "easy", note: "A flat boardwalk loop through giant old cedars." },
      { name: "Lake McDonald", level: "easy", note: "Colorful pebbles along the shore, great for skipping stones." },
      { name: "Hidden Lake Overlook", level: "moderate", note: "From Logan Pass, 2.7 miles round trip, often over snow in early summer. Watch for mountain goats." },
      { name: "Avalanche Lake", level: "moderate", note: "Continues from Trail of the Cedars. About 4.5 miles round trip to a lake with waterfalls." }
    ],
    social: [
      { name: "Wild Goose Island", level: "easy", why: "A tiny island in long St. Mary Lake, seen from a roadside pullout." },
      { name: "Grinnell Glacier", level: "hard", why: "A long hike to a glacier and an icy blue lake, one of the park's most shared views." }
    ],
    airports: [
      { label: "Nearest", code: "GPI", name: "Glacier Park International, Kalispell", drive: "about 35 min", note: "" },
      { label: "Major", code: "GEG", name: "Spokane International", drive: "about 5 hr", note: "" }
    ],
    driveTo: "West Glacier",
    goodToKnow: "No vehicle reservations are needed in 2026, but the shuttle to Logan Pass needs a ticket and Logan Pass parking is limited to 3 hours.",
    officialUrl: "https://www.nps.gov/glac/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "bryce-canyon",
    name: "Bryce Canyon",
    states: ["Utah"],
    lat: 37.5930,
    lng: -112.1871,
    summary: "Thousands of orange rock spires called hoodoos, easy to see from the rim.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Bryce_Canyon_National_Park_BRCA3057.jpg/1280px-Bryce_Canyon_National_Park_BRCA3057.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Bryce_Canyon_National_Park_BRCA3057.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Tall orange and cream rock spires lit by the sun against a deep blue sky."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "It's high up (8,000 to 9,000 feet), so it's cooler than nearby parks. Winter brings snow.",
    crowdNote: "Summer is busiest. A free, optional shuttle runs from April to mid-October.",
    mustSees: [
      { name: "Sunrise and Sunset Points", level: "easy", note: "Paved paths with views straight over the hoodoos." },
      { name: "Rim Trail between Sunrise and Sunset Points", level: "easy", note: "A paved, mostly flat half-mile walk. Hold hands near the edge." },
      { name: "Inspiration Point", level: "easy", note: "One of the widest views. The upper viewpoint is a short uphill walk." },
      { name: "Navajo Loop and Queen's Garden", level: "moderate", note: "Hike down among the hoodoos. The climb back up is steep. Check that both sides are open." }
    ],
    social: [
      { name: "Thor's Hammer", level: "easy", why: "A hoodoo shaped like a giant hammer, seen from Sunset Point." },
      { name: "Wall Street", level: "moderate", why: "Tall, narrow canyon walls with trees reaching for the light, on the Navajo Loop." }
    ],
    airports: [
      { label: "Nearest", code: "CDC", name: "Cedar City Regional", drive: "about 1 hr 30 min", note: "Small airport with few flights." },
      { label: "Major", code: "LAS", name: "Las Vegas Harry Reid International", drive: "about 4 hr", note: "Utah is usually one hour ahead of Las Vegas." }
    ],
    driveTo: "Bryce Canyon Visitor Center",
    goodToKnow: "The high altitude can tire out kids and adults faster. Drink lots of water and take breaks.",
    officialUrl: "https://www.nps.gov/brca/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "arches",
    name: "Arches",
    states: ["Utah"],
    lat: 38.7331,
    lng: -109.5925,
    summary: "More than 2,000 natural stone arches in red rock desert.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/First_Light_at_Delicate_Arch_%288709273042%29.jpg/1280px-First_Light_at_Delicate_Arch_%288709273042%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:First_Light_at_Delicate_Arch_(8709273042).jpg",
      credit: "Arches National Park, National Park Service",
      alt: "Delicate Arch glowing orange in early morning light above a wide sandstone bowl.",
      position: "15% center"
    },
    bestMonths: [3, 4, 5, 9, 10],
    weatherNote: "Summer is very hot with little shade. Winter is cold but quiet.",
    crowdNote: "Spring and fall are busy, with long entrance lines by mid-morning. Arrive early.",
    mustSees: [
      { name: "Balanced Rock", level: "easy", note: "A huge boulder perched on a thin rock tower, with a short loop around it." },
      { name: "The Windows", level: "easy", note: "A short, gentle path to several giant arches." },
      { name: "Double Arch", level: "easy", note: "Two arches joined together, on an easy half-mile walk." },
      { name: "Delicate Arch Viewpoint", level: "easy", note: "See the famous arch from across a canyon, a short walk from the parking lot." },
      { name: "Landscape Arch", level: "moderate", note: "A very long, thin arch on a mostly flat gravel trail, about 2 miles round trip." }
    ],
    social: [
      { name: "Delicate Arch up close", level: "hard", why: "The arch on Utah's license plates. The 3-mile hike is steep with no shade, so go early or at sunset." },
      { name: "Turret Arch through the North Window", level: "easy", why: "Photographers line up at sunrise to frame one arch inside another." }
    ],
    airports: [
      { label: "Nearest", code: "CNY", name: "Canyonlands Regional, Moab", drive: "about 20 min", note: "Small airport with few flights." },
      { label: "Major", code: "SLC", name: "Salt Lake City International", drive: "about 3 hr 45 min", note: "" }
    ],
    driveTo: "Arches Visitor Center",
    goodToKnow: "No timed entry reservation is needed in 2026. Fiery Furnace hikes and Devils Garden Campground still need their own reservations.",
    officialUrl: "https://www.nps.gov/arch/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "mount-rainier",
    name: "Mount Rainier",
    states: ["Washington"],
    lat: 46.8800,
    lng: -121.7269,
    summary: "A giant snowy volcano with wildflower meadows and waterfalls.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Subalpine_Daisies_and_Mount_Rainier_%28b8f3beb2-2ecf-4e8d-b82c-91f22a774983%29.JPG/1280px-Subalpine_Daisies_and_Mount_Rainier_%28b8f3beb2-2ecf-4e8d-b82c-91f22a774983%29.JPG",
      page: "https://commons.wikimedia.org/wiki/File:Subalpine_Daisies_and_Mount_Rainier_(b8f3beb2-2ecf-4e8d-b82c-91f22a774983).JPG",
      credit: "National Park Service",
      alt: "White daisies in a green meadow with snow-covered Mount Rainier behind them."
    },
    bestMonths: [7, 8, 9],
    weatherNote: "Snow covers the Paradise meadows until about July. Wildflowers peak in late July and August.",
    crowdNote: "Summer weekends are very busy, and Paradise parking fills early.",
    mustSees: [
      { name: "Paradise meadows", level: "easy", note: "Paved paths with close views of the mountain and wildflowers." },
      { name: "Myrtle Falls", level: "easy", note: "A short, paved walk from Paradise to a waterfall with the mountain behind it." },
      { name: "Christine Falls", level: "easy", note: "A waterfall framed by a stone bridge, seen from a roadside stop." },
      { name: "Narada Falls", level: "moderate", note: "A short, steep path down to a big, misty waterfall." },
      { name: "Skyline Trail", level: "hard", note: "A 5.5-mile loop above Paradise with snowfields and glacier views." }
    ],
    social: [
      { name: "Reflection Lakes", level: "easy", why: "On a calm morning the mountain appears upside down in the water." },
      { name: "Tipsoo Lake", level: "easy", why: "A small lake ringed with wildflowers, popular at sunrise." }
    ],
    airports: [
      { label: "Nearest and major", code: "SEA", name: "Seattle-Tacoma International", drive: "about 2 hr 30 min", note: "" }
    ],
    driveTo: "Paradise",
    goodToKnow: "No timed entry reservation is needed in 2026. In winter, every car must carry tire chains.",
    officialUrl: "https://www.nps.gov/mora/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "cuyahoga-valley",
    name: "Cuyahoga Valley",
    states: ["Ohio"],
    lat: 41.2808,
    lng: -81.5678,
    summary: "Waterfalls, forest trails and a scenic train between Cleveland and Akron.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Evrod.jpeg/1280px-Evrod.jpeg",
      page: "https://commons.wikimedia.org/wiki/File:Evrod.jpeg",
      credit: "Ytiugibma",
      alt: "The red Everett Covered Bridge with snow on the ground around it."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "Summers are warm and humid. Winters are cold and snowy, good for sledding.",
    crowdNote: "Fall color weekends in October are busiest. Weekdays are quiet.",
    mustSees: [
      { name: "Brandywine Falls", level: "easy", note: "A boardwalk leads to a 60-foot waterfall. The lower viewpoint has stairs." },
      { name: "Towpath Trail", level: "easy", note: "A flat path along the old Ohio & Erie Canal, great for bikes and strollers." },
      { name: "Beaver Marsh", level: "easy", note: "A boardwalk on the Towpath where you can spot beavers, turtles and herons." },
      { name: "Cuyahoga Valley Scenic Railroad", level: "easy", note: "Ride a train through the valley. Tickets are sold separately." },
      { name: "The Ledges", level: "moderate", note: "A loop around mossy sandstone cliffs with small caves to peek into." }
    ],
    social: [
      { name: "Everett Covered Bridge", level: "easy", why: "A red covered bridge that's popular in every season." },
      { name: "Ledges Overlook at sunset", level: "moderate", why: "A rock ledge with a wide view over the forest, a favorite sunset spot." }
    ],
    airports: [
      { label: "Nearest and major", code: "CLE", name: "Cleveland Hopkins International", drive: "about 35 min", note: "" },
      { label: "Another option", code: "CAK", name: "Akron-Canton", drive: "about 40 min", note: "" }
    ],
    driveTo: "Boston Mill Visitor Center",
    goodToKnow: "It's free to enter. Part of the Towpath Trail near Boston closed in fall 2026 for boardwalk repairs, so check that it has reopened.",
    officialUrl: "https://www.nps.gov/cuva/index.htm",
    lastChecked: "November 2026"
  }
];
