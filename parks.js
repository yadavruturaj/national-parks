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
  },
  {
    id: "indiana-dunes",
    name: "Indiana Dunes",
    states: ["Indiana"],
    lat: 41.6533,
    lng: -87.0524,
    summary: "Sandy beaches and tall dunes on Lake Michigan, about an hour from Chicago.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Gfp-indiana-dunes-national-lakeshore-lake-michigan-lakeshore.jpg/1280px-Gfp-indiana-dunes-national-lakeshore-lake-michigan-lakeshore.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Gfp-indiana-dunes-national-lakeshore-lake-michigan-lakeshore.jpg",
      credit: "Yinan Chen",
      alt: "A wide sandy beach on blue Lake Michigan, with grassy dunes on the left."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "Summer is beach season, and the lake is warmest in August. Winters are cold and windy.",
    crowdNote: "Summer weekends are very busy, and beach parking fills by late morning.",
    mustSees: [
      { name: "West Beach", level: "easy", note: "A wide beach with a bathhouse, picnic areas and boardwalks." },
      { name: "Mount Baldy Beach", level: "easy", note: "A beach below a big moving dune. The dune itself is closed, so stay on marked paths." },
      { name: "Paul H. Douglas Center", level: "easy", note: "A small nature center with hands-on exhibits, great for younger kids." },
      { name: "Indiana Dunes Visitor Center", level: "easy", note: "Start here for maps, a short film and junior ranger books." },
      { name: "Cowles Bog Trail", level: "moderate", note: "Wetlands, forest and steep dunes on the way to a quiet beach." }
    ],
    social: [
      { name: "Dune Succession Trail lookout", level: "moderate", why: "About 250 stairs lead to a view over the dunes and the lake." },
      { name: "Chicago skyline across the lake", level: "easy", why: "On clear days, Chicago's towers rise over the water from the western beaches." }
    ],
    airports: [
      { label: "Nearest", code: "MDW", name: "Chicago Midway International", drive: "about 1 hr", note: "" },
      { label: "Major", code: "ORD", name: "Chicago O'Hare International", drive: "about 1 hr 15 min", note: "Chicago traffic can add a lot of time." }
    ],
    driveTo: "Indiana Dunes Visitor Center",
    goodToKnow: "Mount Baldy's beach reopened in June 2026, but the top and face of the dune stay closed because the sand can collapse.",
    officialUrl: "https://www.nps.gov/indu/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "hot-springs",
    name: "Hot Springs",
    states: ["Arkansas"],
    lat: 34.5217,
    lng: -93.0424,
    summary: "Grand old bathhouses, steaming springs and forest trails right in a city.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Hot_Springs_National_Park_HOSP1850.jpg/1280px-Hot_Springs_National_Park_HOSP1850.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Hot_Springs_National_Park_HOSP1850.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Central Avenue in Hot Springs, with historic buildings and a large hotel against wooded hills."
    },
    bestMonths: [3, 4, 5, 10, 11],
    weatherNote: "Summers are hot and humid. Spring brings blooming dogwoods, and fall has colorful leaves.",
    crowdNote: "Spring and fall weekends are busiest. Weekdays are calm.",
    mustSees: [
      { name: "Bathhouse Row", level: "easy", note: "A row of grand old bathhouses along a flat, paved sidewalk." },
      { name: "Fordyce Bathhouse Visitor Center", level: "easy", note: "A free museum inside a restored bathhouse, with old tubs and gym equipment." },
      { name: "Grand Promenade", level: "easy", note: "A wide brick path behind Bathhouse Row, good for strollers." },
      { name: "Spring water fountains", level: "easy", note: "Fill your water bottles with free spring water, warm or cooled." },
      { name: "Hot Springs Mountain Tower", level: "easy", note: "An elevator ride to the top of a 216-foot tower with mountain views. Tickets required." }
    ],
    social: [
      { name: "Hot Water Cascade", level: "easy", why: "Steaming water tumbles down a rocky hillside next to Bathhouse Row." },
      { name: "Buckstaff Bathhouse", level: "easy", why: "A traditional thermal bath in a bathhouse open since 1912. Book ahead." }
    ],
    airports: [
      { label: "Nearest", code: "LIT", name: "Clinton National Airport, Little Rock", drive: "about 1 hr", note: "" },
      { label: "Major", code: "DFW", name: "Dallas Fort Worth International", drive: "about 4 hr 30 min", note: "" }
    ],
    driveTo: "Bathhouse Row",
    goodToKnow: "The park is in downtown Hot Springs, so restaurants and shops are a short walk away. Bath services cost extra.",
    officialUrl: "https://www.nps.gov/hosp/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "shenandoah",
    name: "Shenandoah",
    states: ["Virginia"],
    lat: 38.4755,
    lng: -78.4535,
    summary: "A long mountain road with overlooks, waterfalls and deer, close to Washington, D.C.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Naked_Creek_Overlook%2C_October_6.jpg/1280px-Naked_Creek_Overlook%2C_October_6.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Naked_Creek_Overlook,_October_6.jpg",
      credit: "Shenandoah National Park, National Park Service",
      alt: "Big trees with yellow and green fall leaves beside a stone wall at a Skyline Drive overlook."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "Fall colors usually peak in mid to late October. Skyline Drive can close in bad winter weather or high winds.",
    crowdNote: "October weekends are very crowded, with long entrance lines. Go on a weekday if you can.",
    mustSees: [
      { name: "Skyline Drive", level: "easy", note: "A 105-mile scenic road with about 70 overlooks. The speed limit is 35 mph." },
      { name: "Big Meadows", level: "easy", note: "An open meadow where deer graze, especially in the evening." },
      { name: "Limberlost Trail", level: "easy", note: "A flat, accessible 1.3-mile loop through the woods." },
      { name: "Stony Man Trail", level: "moderate", note: "About 1.6 miles round trip to a rocky summit with big valley views." },
      { name: "Dark Hollow Falls", level: "moderate", note: "A short but steep trail to a waterfall. The walk back up is the hard part." }
    ],
    social: [
      { name: "Old Rag Mountain", level: "hard", why: "A rock-scramble hike to a huge view, one of the most famous hikes in the East." },
      { name: "Hawksbill Summit at sunset", level: "moderate", why: "The park's highest point, with views in every direction." }
    ],
    airports: [
      { label: "Nearest and major", code: "IAD", name: "Washington Dulles International", drive: "about 1 hr 15 min", note: "Charlottesville (CHO) is closer to the park's south end." }
    ],
    driveTo: "the north entrance at Front Royal",
    goodToKnow: "Old Rag needs a day-use ticket from March 1 to November 30. Check recreation.gov before you go.",
    officialUrl: "https://www.nps.gov/shen/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "hawaii-volcanoes",
    name: "Hawaiʻi Volcanoes",
    states: ["Hawaii"],
    lat: 19.4194,
    lng: -155.2885,
    summary: "Active volcanoes, steaming vents and black lava fields on the Big Island.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Pahoeoe_fountain_edit2.jpg/1280px-Pahoeoe_fountain_edit2.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Pahoeoe_fountain_edit2.jpg",
      credit: "J.D. Griggs, U.S. Geological Survey",
      alt: "A fountain of glowing red lava arching over a black lava field.",
      position: "20% center"
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "The summit is about 4,000 feet high, so it's often cool and rainy. Bring a jacket.",
    crowdNote: "Winter and summer holidays are busiest. Eruption viewpoints get crowded after dark.",
    mustSees: [
      { name: "Kīlauea summit overlooks", level: "easy", note: "Paved viewpoints over the summit crater. Some close when the volcano is active." },
      { name: "Steam Vents", level: "easy", note: "Steam rises from cracks in the ground, right next to a parking area." },
      { name: "Nāhuku (Thurston Lava Tube)", level: "easy", note: "A short walk through a lit lava cave in a rain forest. There are some stairs." },
      { name: "Chain of Craters Road", level: "easy", note: "Drive down to the ocean past craters and old lava flows." },
      { name: "Kīlauea Iki Trail", level: "moderate", note: "A 4-mile loop down through rain forest and across a crater floor that was a lava lake in 1959." }
    ],
    social: [
      { name: "Lava glow at night", level: "easy", why: "When Kīlauea is erupting, the red glow from the crater rim after dark is unforgettable." },
      { name: "Hōlei Sea Arch", level: "easy", why: "A rock arch carved by waves at the end of Chain of Craters Road." }
    ],
    airports: [
      { label: "Nearest", code: "ITO", name: "Hilo International", drive: "about 45 min", note: "" },
      { label: "Another option", code: "KOA", name: "Kona International", drive: "about 2 hr 15 min", note: "Kona has more flights from the mainland." }
    ],
    driveTo: "Kīlauea Visitor Center",
    goodToKnow: "Kīlauea's activity changes quickly, and viewpoints can close because of volcanic gas or falling ash. Check the park's eruption page on the day you go.",
    officialUrl: "https://www.nps.gov/havo/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "death-valley",
    name: "Death Valley",
    states: ["California", "Nevada"],
    lat: 36.5054,
    lng: -117.0794,
    summary: "The hottest, lowest and driest park, with salt flats, sand dunes and colorful hills.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Telescope_Peak_is_reflected_in_a_shallow_pool_in_Badwater_Basin_following_rains._%28198717b7-3110-474a-a060-1a19606d47a4%29.jpg/1280px-Telescope_Peak_is_reflected_in_a_shallow_pool_in_Badwater_Basin_following_rains._%28198717b7-3110-474a-a060-1a19606d47a4%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Telescope_Peak_is_reflected_in_a_shallow_pool_in_Badwater_Basin_following_rains._(198717b7-3110-474a-a060-1a19606d47a4).jpg",
      credit: "National Park Service",
      alt: "Snowy mountains reflected in a shallow pool on the Badwater Basin salt flat."
    },
    bestMonths: [11, 12, 1, 2, 3],
    weatherNote: "Summer is extremely hot, often over 115°F. November to March is mild and pleasant.",
    crowdNote: "Spring break and winter holidays are busiest, and wildflower springs bring big crowds.",
    mustSees: [
      { name: "Badwater Basin", level: "easy", note: "Walk onto a giant salt flat, 282 feet below sea level." },
      { name: "Zabriskie Point", level: "easy", note: "A short, steep paved walk to a view of golden, wrinkled hills." },
      { name: "Mesquite Flat Sand Dunes", level: "easy", note: "Run and roll on soft dunes. Go early, before the sand gets hot." },
      { name: "Furnace Creek Visitor Center", level: "easy", note: "See the big thermometer and learn how animals survive the heat." },
      { name: "Golden Canyon", level: "moderate", note: "A walk up a canyon between golden walls. There's no shade, so go early." }
    ],
    social: [
      { name: "Dante's View", level: "easy", why: "Look a mile straight down onto Badwater Basin from a mountaintop overlook." },
      { name: "Artists Palette", level: "easy", why: "Hills streaked with pink, green and purple on the one-way Artists Drive." }
    ],
    airports: [
      { label: "Nearest and major", code: "LAS", name: "Las Vegas Harry Reid International", drive: "about 2 hr 15 min", note: "Fill up on gas before you go. Stations in the park are few and expensive." }
    ],
    driveTo: "Furnace Creek",
    goodToKnow: "Flash floods can damage roads. Titus Canyon Road is closed for repairs until about May 2027. Carry plenty of water, even in winter.",
    officialUrl: "https://www.nps.gov/deva/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "sequoia",
    name: "Sequoia",
    states: ["California"],
    lat: 36.4864,
    lng: -118.5658,
    summary: "Home of the General Sherman Tree, the biggest tree on Earth by volume.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/SEQU_210603_SAT_006_Deer_in_Sequoias.jpg_%2892174b71-7af1-49fa-8161-27205cccbcbc%29.jpg/1280px-SEQU_210603_SAT_006_Deer_in_Sequoias.jpg_%2892174b71-7af1-49fa-8161-27205cccbcbc%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:SEQU_210603_SAT_006_Deer_in_Sequoias.jpg_(92174b71-7af1-49fa-8161-27205cccbcbc).jpg",
      credit: "National Park Service",
      alt: "Huge reddish sequoia trunks in a green forest, with a deer among them."
    },
    bestMonths: [6, 7, 8, 9, 10],
    weatherNote: "Snow is common in the Giant Forest from about November to April, and tire chains may be needed.",
    crowdNote: "Summer weekends are busiest. Parking near the General Sherman Tree fills early.",
    mustSees: [
      { name: "General Sherman Tree", level: "easy", note: "A paved path to the biggest tree on Earth. The path from the main lot is steep on the way back." },
      { name: "Big Trees Trail", level: "easy", note: "A flat, paved 1-mile loop around a meadow ringed by giant sequoias." },
      { name: "Tunnel Log", level: "easy", note: "Drive or walk through a tunnel cut in a fallen sequoia." },
      { name: "Congress Trail", level: "moderate", note: "A paved 2-mile loop with some hills, past groups of giant trees." },
      { name: "Moro Rock", level: "moderate", note: "Climb about 350 steps to the top of a granite dome. Railings help, but it's high." }
    ],
    social: [
      { name: "Crescent Meadow", level: "easy", why: "A bright green meadow ringed by giant trees, which John Muir called the gem of the Sierra." },
      { name: "Tharp's Log", level: "easy", why: "A tiny cabin built inside a hollow fallen sequoia." }
    ],
    airports: [
      { label: "Nearest", code: "FAT", name: "Fresno Yosemite International", drive: "about 2 hr", note: "" },
      { label: "Major", code: "LAX", name: "Los Angeles International", drive: "about 4 hr", note: "Often longer in Los Angeles traffic." }
    ],
    driveTo: "the General Sherman Tree",
    goodToKnow: "In summer, the road to Moro Rock and Tunnel Log is closed to cars on weekends and holidays, so ride the free shuttle. Vehicles over 22 feet are limited on some roads.",
    officialUrl: "https://www.nps.gov/seki/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "capitol-reef",
    name: "Capitol Reef",
    states: ["Utah"],
    lat: 38.0877,
    lng: -111.1355,
    summary: "Colorful cliffs, stone arches and historic orchards where you can pick fruit.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Capitol_Reef_National_Park_CARE4486.jpg/1280px-Capitol_Reef_National_Park_CARE4486.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Capitol_Reef_National_Park_CARE4486.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Tall red and tan sandstone cliffs above a dry wash dotted with green shrubs."
    },
    bestMonths: [4, 5, 9, 10],
    weatherNote: "Summer is hot, with afternoon storms that can cause flash floods. Winter is cold but quiet.",
    crowdNote: "Spring and fall are busiest. Hickman Bridge parking fills by mid-morning.",
    mustSees: [
      { name: "Fruita orchards", level: "easy", note: "Historic orchards where you can pick fruit in season for a small fee." },
      { name: "Gifford Homestead", level: "easy", note: "An old farmhouse that sells homemade pies, a family favorite." },
      { name: "Petroglyph boardwalk", level: "easy", note: "A short boardwalk to ancient rock carvings along Highway 24." },
      { name: "Capitol Gorge", level: "easy", note: "Drive the Scenic Drive, then walk a flat canyon to pioneers' names carved in the walls." },
      { name: "Hickman Bridge", level: "moderate", note: "About 1.8 miles round trip, with some climbing, to a big natural bridge." }
    ],
    social: [
      { name: "Cassidy Arch", level: "hard", why: "A steep hike that ends with you standing right on top of a huge arch." },
      { name: "Panorama Point", level: "easy", why: "Wide canyon views by day and some of the darkest, starriest skies anywhere at night." }
    ],
    airports: [
      { label: "Nearest", code: "CNY", name: "Canyonlands Regional, Moab", drive: "about 2 hr 15 min", note: "Small airport with few flights." },
      { label: "Major", code: "SLC", name: "Salt Lake City International", drive: "about 3 hr 30 min", note: "" }
    ],
    driveTo: "Capitol Reef Visitor Center",
    goodToKnow: "Gifford Homestead pies often sell out by early afternoon. Stay out of narrow canyons when storms are forecast.",
    officialUrl: "https://www.nps.gov/care/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "badlands",
    name: "Badlands",
    states: ["South Dakota"],
    lat: 43.8554,
    lng: -102.3397,
    summary: "Striped, jagged rock formations, fossils and prairie full of bison and prairie dogs.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Badlands_National_Park_at_low_light.jpg/1280px-Badlands_National_Park_at_low_light.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Badlands_National_Park_at_low_light.jpg",
      credit: "National Park Service",
      alt: "Layered tan and pink badland formations at dusk above a green grassy slope."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "Summers are hot, with sudden thunderstorms. Winters are cold and windy.",
    crowdNote: "Summer is busiest, when many families combine it with Mount Rushmore.",
    mustSees: [
      { name: "Badlands Loop Road", level: "easy", note: "A 39-mile scenic drive with many overlooks." },
      { name: "Fossil Exhibit Trail", level: "easy", note: "A short, flat boardwalk with fossil copies you can touch." },
      { name: "Door and Window Trails", level: "easy", note: "Short boardwalks to openings in the badlands wall." },
      { name: "Roberts Prairie Dog Town", level: "easy", note: "Watch hundreds of prairie dogs pop in and out of their burrows." },
      { name: "Notch Trail", level: "hard", note: "Climb a log ladder up a cliff to a big view. Not for anyone afraid of heights." }
    ],
    social: [
      { name: "Yellow Mounds Overlook", level: "easy", why: "Bright yellow and red hills that look painted." },
      { name: "Pinnacles Overlook at sunset", level: "easy", why: "Sharp spires that glow orange in the evening light." }
    ],
    airports: [
      { label: "Nearest", code: "RAP", name: "Rapid City Regional", drive: "about 1 hr 15 min", note: "Mount Rushmore is also about an hour from Rapid City." }
    ],
    driveTo: "Ben Reifel Visitor Center",
    goodToKnow: "The rock crumbles easily, so stay back from edges. Never walk up to bison. The Notch Trail closed in late August 2026 for ladder repairs, so check that it has reopened.",
    officialUrl: "https://www.nps.gov/badl/index.htm",
    lastChecked: "November 2026"
  },
  {
    id: "channel-islands",
    name: "Channel Islands",
    states: ["California"],
    lat: 34.0069,
    lng: -119.7785,
    summary: "Wild islands off the California coast, reached only by boat or small plane.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Channel_Islands_National_Park_CHIS1286.jpg/1280px-Channel_Islands_National_Park_CHIS1286.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Channel_Islands_National_Park_CHIS1286.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "A rocky island coastline with white waves crashing below green cliffs."
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "The islands are often windy and foggy. Spring brings wildflowers, and fall usually has the calmest seas.",
    crowdNote: "Boats sell out on summer weekends, so book early.",
    mustSees: [
      { name: "Boat ride across the channel", level: "easy", note: "The ride from Ventura often passes dolphins, and whales in season." },
      { name: "Scorpion Anchorage, Santa Cruz Island", level: "easy", note: "A beach landing with picnic tables, kayaking and a flat walk to an old ranch." },
      { name: "Island foxes", level: "easy", note: "Tiny foxes found nowhere else on Earth often wander near the campgrounds." },
      { name: "Cavern Point Loop", level: "moderate", note: "A 2-mile loop with cliff-top views. Watch for whales." },
      { name: "Anacapa Island", level: "moderate", note: "Climb 157 stairs from the landing, then follow flat trails with huge ocean views." }
    ],
    social: [
      { name: "Inspiration Point, Anacapa", level: "moderate", why: "The classic view along the island's narrow rocky spine." },
      { name: "Sea caves by kayak", level: "hard", why: "Guided kayak trips paddle into sea caves along Santa Cruz Island." }
    ],
    airports: [
      { label: "Nearest", code: "SBA", name: "Santa Barbara Municipal", drive: "about 45 min", note: "" },
      { label: "Major", code: "LAX", name: "Los Angeles International", drive: "about 1 hr 30 min", note: "Often longer in Los Angeles traffic." }
    ],
    driveTo: "Ventura Harbor, where the boats leave",
    goodToKnow: "There's no food, water or shops on the islands, so bring everything. Pack motion sickness medicine for the boat.",
    officialUrl: "https://www.nps.gov/chis/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "kings-canyon",
    name: "Kings Canyon",
    states: ["California"],
    lat: 36.8879,
    lng: -118.5551,
    summary: "Giant sequoias and one of the deepest canyons in North America.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Kings_Canyon_National_Park%2C_California_%2826601078473%29.jpg/1280px-Kings_Canyon_National_Park%2C_California_%2826601078473%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Kings_Canyon_National_Park,_California_(26601078473).jpg",
      credit: "Blake Carroll",
      alt: "Mist drifting over a forested canyon with steep mountain walls."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "The road down into the canyon (Cedar Grove) is open only from about late April to mid-November.",
    crowdNote: "Calmer than Sequoia next door. Summer weekends at Grant Grove are busiest.",
    mustSees: [
      { name: "General Grant Tree", level: "easy", note: "A paved loop to the second-biggest tree on Earth, called the Nation's Christmas Tree." },
      { name: "Fallen Monarch", level: "easy", note: "A hollow fallen sequoia you can walk right through, on the General Grant loop." },
      { name: "Panoramic Point", level: "easy", note: "A short, steep paved walk to a view over the High Sierra." },
      { name: "Zumwalt Meadow", level: "easy", note: "A mostly flat loop in Cedar Grove with river and cliff views." },
      { name: "Mist Falls", level: "hard", note: "An 8-mile round trip hike to a powerful waterfall." }
    ],
    social: [
      { name: "Roaring River Falls", level: "easy", why: "A short paved walk to a waterfall rushing through a granite chute." },
      { name: "Kings Canyon Scenic Byway", level: "easy", why: "A winding road that drops deep into the canyon, with pullouts all the way." }
    ],
    airports: [
      { label: "Nearest", code: "FAT", name: "Fresno Yosemite International", drive: "about 1 hr 15 min", note: "" },
      { label: "Major", code: "LAX", name: "Los Angeles International", drive: "about 4 hr", note: "Often longer in Los Angeles traffic." }
    ],
    driveTo: "Grant Grove",
    goodToKnow: "The road down to Cedar Grove is closed for winter until about mid-April 2027. Grant Grove stays open all year, but tire chains may be needed.",
    officialUrl: "https://www.nps.gov/seki/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "lassen-volcanic",
    name: "Lassen Volcanic",
    states: ["California"],
    lat: 40.4977,
    lng: -121.4207,
    summary: "A volcano with bubbling mud pots, steaming vents and clear mountain lakes.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Lassen_Peak_and_Lake_Helen.jpg/1280px-Lassen_Peak_and_Lake_Helen.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Lassen_Peak_and_Lake_Helen.jpg",
      credit: "National Park Service",
      alt: "Rocky Lassen Peak rising above the deep blue water of Lake Helen."
    },
    bestMonths: [7, 8, 9],
    weatherNote: "Heavy snow keeps the main park road closed for much of the year. It usually opens all the way by early July.",
    crowdNote: "One of the quieter parks. August weekends are busiest.",
    mustSees: [
      { name: "Sulphur Works", level: "easy", note: "Bubbling mud pots and steam right next to the road. They smell like rotten eggs!" },
      { name: "Manzanita Lake", level: "easy", note: "A flat 1.8-mile loop around a lake with views of Lassen Peak." },
      { name: "Lake Helen", level: "easy", note: "A blue lake right beside the road at the foot of Lassen Peak." },
      { name: "Bumpass Hell", level: "moderate", note: "A 3-mile round trip to the park's biggest area of boiling pools, seen from boardwalks." },
      { name: "Lassen Peak Trail", level: "hard", note: "A steep 5-mile round trip to the top of the volcano." }
    ],
    social: [
      { name: "Lassen Peak reflected in Manzanita Lake", level: "easy", why: "The mountain mirrored in still water, best at sunrise." },
      { name: "Kings Creek Falls", level: "moderate", why: "A forest hike to a waterfall tumbling down a rocky staircase." }
    ],
    airports: [
      { label: "Nearest", code: "RDD", name: "Redding Regional", drive: "about 1 hr", note: "Small airport with few flights." },
      { label: "Major", code: "SMF", name: "Sacramento International", drive: "about 3 hr", note: "" }
    ],
    driveTo: "Kohm Yah-mah-nee Visitor Center",
    goodToKnow: "Stay on boardwalks in the steaming areas. The ground can be thin, and the water is boiling hot.",
    officialUrl: "https://www.nps.gov/lavo/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "pinnacles",
    name: "Pinnacles",
    states: ["California"],
    lat: 36.4906,
    lng: -121.1825,
    summary: "Rocky spires, cool talus caves and California condors soaring overhead.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Pinnacles_National_Park_PINN3708.jpg/1280px-Pinnacles_National_Park_PINN3708.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Pinnacles_National_Park_PINN3708.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Jagged reddish rock spires rising above green, brush-covered hills."
    },
    bestMonths: [2, 3, 4, 5, 10, 11],
    weatherNote: "Summer is very hot, often over 100°F. Spring has wildflowers.",
    crowdNote: "Spring weekends are busiest, and parking lots fill early.",
    mustSees: [
      { name: "Pinnacles Visitor Center", level: "easy", note: "Exhibits about condors and the park's rocks, at the east entrance." },
      { name: "Bear Gulch Cave", level: "moderate", note: "A short trail through a dark cave made of fallen boulders. Bring a flashlight. Parts close for bats." },
      { name: "Bear Gulch Reservoir", level: "moderate", note: "A small lake above the cave, a good place to turn around." },
      { name: "Balconies Cave", level: "moderate", note: "From the west side, a mostly flat trail to a cave you scramble through with a flashlight." },
      { name: "Condor Gulch Trail", level: "moderate", note: "A climb to an overlook where condors are often seen." }
    ],
    social: [
      { name: "High Peaks Trail", level: "hard", why: "Steep steps carved into the rock, with condors gliding close by." }
    ],
    airports: [
      { label: "Nearest", code: "SJC", name: "San José Mineta International", drive: "about 1 hr 30 min", note: "" },
      { label: "Major", code: "SFO", name: "San Francisco International", drive: "about 2 hr", note: "Often longer in Bay Area traffic." }
    ],
    driveTo: "the east entrance",
    goodToKnow: "No road crosses the park. The east and west entrances aren't connected by car, so pick one before you go.",
    officialUrl: "https://www.nps.gov/pinn/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "redwood",
    name: "Redwood",
    states: ["California"],
    lat: 41.2132,
    lng: -124.0046,
    summary: "The tallest trees on Earth, plus wild beaches and herds of elk.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Redwood_National_Park_REDW9342.jpg/1280px-Redwood_National_Park_REDW9342.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Redwood_National_Park_REDW9342.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Tall redwood trunks rising through a shady green forest."
    },
    bestMonths: [5, 6, 7, 8, 9, 10],
    weatherNote: "It's cool and often foggy, even in summer. Winters are rainy.",
    crowdNote: "Summer is busiest, but trails rarely feel crowded.",
    mustSees: [
      { name: "Lady Bird Johnson Grove", level: "easy", note: "A gentle 1.5-mile loop through a quiet redwood grove." },
      { name: "Big Tree Wayside", level: "easy", note: "A short, flat walk to a giant redwood right by the parking lot." },
      { name: "Elk Prairie", level: "easy", note: "Roosevelt elk often graze in the open meadow near the visitor center." },
      { name: "Klamath River Overlook", level: "easy", note: "A high viewpoint where you may spot whales offshore." },
      { name: "Fern Canyon", level: "moderate", note: "Walk between 50-foot walls covered in ferns. Expect wet feet and creek crossings." }
    ],
    social: [
      { name: "Stout Grove", level: "easy", why: "A flat loop among huge redwoods that often glow in morning light." },
      { name: "Newton B. Drury Scenic Parkway", level: "easy", why: "A winding road through towering old-growth redwoods." }
    ],
    airports: [
      { label: "Nearest", code: "ACV", name: "California Redwood Coast-Humboldt County", drive: "about 45 min", note: "Small airport with few flights." },
      { label: "Major", code: "SFO", name: "San Francisco International", drive: "about 5 hr 30 min", note: "" }
    ],
    driveTo: "Prairie Creek Visitor Center",
    goodToKnow: "The park is run together with three California state parks. Parking for Fern Canyon needs a permit from about mid-May to mid-September.",
    officialUrl: "https://www.nps.gov/redw/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "crater-lake",
    name: "Crater Lake",
    states: ["Oregon"],
    lat: 42.8684,
    lng: -122.1685,
    summary: "The deepest lake in the US, bright blue and ringed by cliffs.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Crater_Lake_National_Park_-_HCP_-_October_13%2C_2022_-_015.jpg/1280px-Crater_Lake_National_Park_-_HCP_-_October_13%2C_2022_-_015.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Crater_Lake_National_Park_-_HCP_-_October_13,_2022_-_015.jpg",
      credit: "Vulturesong",
      alt: "Deep blue Crater Lake with Wizard Island, framed by pine trees."
    },
    bestMonths: [7, 8, 9],
    weatherNote: "Snow often stays into July. Rim Drive is usually open only from about July to October.",
    crowdNote: "July and August are busiest.",
    mustSees: [
      { name: "Rim Village and Sinnott Overlook", level: "easy", note: "The main viewpoint over the lake, steps from parking." },
      { name: "Rim Drive viewpoints", level: "easy", note: "Stop at overlooks around the rim. Part of East Rim Drive was closed for construction in 2026." },
      { name: "Plaikni Falls", level: "easy", note: "A gentle 2-mile round trip through forest to a waterfall." },
      { name: "Watchman Peak", level: "moderate", note: "A 1.6-mile round trip to a fire lookout above Wizard Island." },
      { name: "Garfield Peak", level: "hard", note: "A steep 3.4-mile round trip from Rim Village." }
    ],
    social: [
      { name: "Wizard Island from Watchman Overlook", level: "easy", why: "The famous island-in-a-lake view, from a roadside pullout." },
      { name: "Phantom Ship Overlook", level: "easy", why: "A small rocky island that looks like a ghostly ship." }
    ],
    airports: [
      { label: "Nearest", code: "MFR", name: "Rogue Valley International-Medford", drive: "about 1 hr 30 min", note: "" },
      { label: "Major", code: "PDX", name: "Portland International", drive: "about 4 hr 30 min", note: "" }
    ],
    driveTo: "Rim Village",
    goodToKnow: "The trail down to the lake (Cleetwood Cove) is closed for rebuilding through 2028, so there are no boat tours or swimming. Snow closes most roads from about November to June.",
    officialUrl: "https://www.nps.gov/crla/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "north-cascades",
    name: "North Cascades",
    states: ["Washington"],
    lat: 48.7718,
    lng: -121.2985,
    summary: "Jagged peaks, glaciers and bright turquoise lakes along a scenic highway.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/North_Cascades_National_Park_-_HCP_-_October_20%2C_2022_-_040.jpg/1280px-North_Cascades_National_Park_-_HCP_-_October_20%2C_2022_-_040.jpg",
      page: "https://commons.wikimedia.org/wiki/File:North_Cascades_National_Park_-_HCP_-_October_20,_2022_-_040.jpg",
      credit: "Vulturesong",
      alt: "Forested slopes and rugged mountains under a blue sky with clouds."
    },
    bestMonths: [7, 8, 9],
    weatherNote: "Highway 20 closes every winter, usually from about November to April.",
    crowdNote: "One of the least visited parks. Summer weekends bring more people to Diablo Lake.",
    mustSees: [
      { name: "Diablo Lake Overlook", level: "easy", note: "A roadside view of a glowing turquoise lake." },
      { name: "Trail of the Cedars, Newhalem", level: "easy", note: "A flat loop that starts across a suspension bridge over the river." },
      { name: "Ladder Creek Falls", level: "easy", note: "A short garden path to a waterfall lit with colored lights at night." },
      { name: "Washington Pass Overlook", level: "easy", note: "A short paved walk to views of the towering Liberty Bell spires, on Highway 20." },
      { name: "Maple Pass Loop", level: "hard", note: "A 7-mile loop past alpine lakes, with larches that turn gold in fall." }
    ],
    social: [
      { name: "Blue Lake", level: "moderate", why: "A 4.4-mile round trip to a jewel-colored lake below rocky peaks." },
      { name: "Diablo Lake from a kayak", level: "moderate", why: "Paddling the bright green-blue water is a favorite summer photo." }
    ],
    airports: [
      { label: "Nearest and major", code: "SEA", name: "Seattle-Tacoma International", drive: "about 2 hr 15 min", note: "" }
    ],
    driveTo: "Newhalem",
    goodToKnow: "A rockslide kept Highway 20 closed until mid-June in 2026, so check the opening date for a spring trip. Some favorite stops are in the national forest next to the park.",
    officialUrl: "https://www.nps.gov/noca/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "great-basin",
    name: "Great Basin",
    states: ["Nevada"],
    lat: 38.9833,
    lng: -114.3,
    summary: "Ancient bristlecone pines, a marble cave and some of the darkest night skies in the country.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Great_Basin_National_Park_by_night.jpg/1280px-Great_Basin_National_Park_by_night.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Great_Basin_National_Park_by_night.jpg",
      credit: "National Park Service",
      alt: "A twisted bristlecone pine tree under a starry night sky."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "The high scenic drive usually opens all the way only from about June to October. Nights are cold even in summer.",
    crowdNote: "One of the least crowded parks, but cave tours can sell out in summer.",
    mustSees: [
      { name: "Wheeler Peak Scenic Drive", level: "easy", note: "A 12-mile road climbing to 10,000 feet with big views." },
      { name: "Night sky programs", level: "easy", note: "Rangers lead stargazing with telescopes in summer." },
      { name: "Lehman Caves tour", level: "moderate", note: "A ranger-led tour through a marble cave full of formations. Book ahead." },
      { name: "Alpine Lakes Loop", level: "moderate", note: "A 2.7-mile loop past two mountain lakes below Wheeler Peak." },
      { name: "Bristlecone Pine Trail", level: "moderate", note: "About 3 miles round trip to trees that are thousands of years old." }
    ],
    social: [
      { name: "Bristlecones under the Milky Way", level: "moderate", why: "Ancient twisted trees against a sky packed with stars." },
      { name: "Wheeler Peak from Stella Lake", level: "moderate", why: "A snowy peak reflected in a quiet mountain lake." }
    ],
    airports: [
      { label: "Nearest", code: "SLC", name: "Salt Lake City International", drive: "about 3 hr 45 min", note: "" },
      { label: "Another option", code: "LAS", name: "Las Vegas Harry Reid International", drive: "about 4 hr 30 min", note: "" }
    ],
    driveTo: "Lehman Caves Visitor Center",
    goodToKnow: "Towns are small and far apart. Fill up on gas and food in Baker or Ely before you arrive.",
    officialUrl: "https://www.nps.gov/grba/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "haleakala",
    name: "Haleakalā",
    states: ["Hawaii"],
    lat: 20.7204,
    lng: -156.1552,
    summary: "A huge volcanic crater above the clouds, plus waterfalls and pools on Maui's coast.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Haleakala_National_Park_HALE1827.jpg/1280px-Haleakala_National_Park_HALE1827.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Haleakala_National_Park_HALE1827.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Reddish volcanic crater landscape with a wooden Haleakalā Crater sign."
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "The summit is 10,000 feet high and can be near freezing at sunrise. Bring warm layers.",
    crowdNote: "Sunrise is very popular and needs a reservation.",
    mustSees: [
      { name: "Puʻu ʻUlaʻula summit", level: "easy", note: "A short walk to the highest viewpoint on Maui." },
      { name: "Leleiwi Overlook", level: "easy", note: "A short walk to a crater view, often above a sea of clouds." },
      { name: "Pools of ʻOheʻo", level: "easy", note: "In the Kīpahulu area, a short loop to pools and waterfalls by the ocean. Swimming may be closed." },
      { name: "Sliding Sands Trail", level: "moderate", note: "Walk a little way down into the crater. The climb back up is slow at this height." },
      { name: "Pīpīwai Trail", level: "moderate", note: "A 4-mile round trip past a giant banyan tree and a bamboo forest to a 400-foot waterfall." }
    ],
    social: [
      { name: "Sunrise above the clouds", level: "easy", why: "One of the most famous sunrises in the world. A reservation is required." },
      { name: "Silversword plants", level: "easy", why: "Rare silvery plants that grow only here, near the summit." }
    ],
    airports: [
      { label: "Nearest and major", code: "OGG", name: "Kahului Airport", drive: "about 1 hr 30 min", note: "" }
    ],
    driveTo: "the summit",
    goodToKnow: "A sunrise reservation is needed to drive to the summit between 3 and 7 a.m. The summit and the Kīpahulu coast are far apart, so plan them as separate days.",
    officialUrl: "https://www.nps.gov/hale/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "saguaro",
    name: "Saguaro",
    states: ["Arizona"],
    lat: 32.2967,
    lng: -111.1666,
    summary: "Forests of giant saguaro cacti on both sides of Tucson.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Saguaro_cactus_forest.jpg/1280px-Saguaro_cactus_forest.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Saguaro_cactus_forest.jpg",
      credit: "Todd M. Edgar, National Park Service",
      alt: "A hillside covered with tall saguaro cacti under a blue sky."
    },
    bestMonths: [1, 2, 3, 4, 10, 11, 12],
    weatherNote: "Summer is very hot. Saguaro flowers bloom in May and June.",
    crowdNote: "Winter and spring are busiest, but it rarely feels crowded.",
    mustSees: [
      { name: "Cactus Forest Loop Drive", level: "easy", note: "An 8-mile paved loop through thick saguaro forest in the east district." },
      { name: "Desert Discovery Trail", level: "easy", note: "A flat, paved half-mile path with signs about desert life, in the west district." },
      { name: "Signal Hill petroglyphs", level: "easy", note: "A short climb to rocks carved by the Hohokam people long ago." },
      { name: "Bajada Loop Drive", level: "easy", note: "A gravel drive through dense cactus in the west district." },
      { name: "Valley View Overlook Trail", level: "easy", note: "A short trail to a wide view over a saguaro-filled valley." }
    ],
    social: [
      { name: "Saguaros at sunset", level: "easy", why: "Cactus silhouettes against a glowing sky, especially in the west district." }
    ],
    airports: [
      { label: "Nearest", code: "TUS", name: "Tucson International", drive: "about 30 min", note: "" },
      { label: "Major", code: "PHX", name: "Phoenix Sky Harbor", drive: "about 2 hr", note: "" }
    ],
    driveTo: "Red Hills Visitor Center (west district)",
    goodToKnow: "The park has two districts on opposite sides of Tucson, about an hour apart. Keep kids away from cholla cactus: its spines grab onto clothes and skin.",
    officialUrl: "https://www.nps.gov/sagu/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "petrified-forest",
    name: "Petrified Forest",
    states: ["Arizona"],
    lat: 34.91,
    lng: -109.8068,
    summary: "Colorful logs turned to stone, painted desert hills and ancient rock art.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Petrified_Forest_National_Park_PEFO2102.jpg/1280px-Petrified_Forest_National_Park_PEFO2102.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Petrified_Forest_National_Park_PEFO2102.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Colorful layered desert hills with yellow shrubs in front."
    },
    bestMonths: [3, 4, 5, 9, 10, 11],
    weatherNote: "Summers are hot with afternoon storms. Winters are cold and windy.",
    crowdNote: "Rarely crowded. Many families drive through in a few hours.",
    mustSees: [
      { name: "Giant Logs Trail", level: "easy", note: "A short loop behind the visitor center with some of the biggest stone logs." },
      { name: "Crystal Forest", level: "easy", note: "A paved loop among sparkling pieces of petrified wood." },
      { name: "Newspaper Rock", level: "easy", note: "Hundreds of ancient rock carvings, seen from an overlook. Binoculars help." },
      { name: "Painted Desert Inn", level: "easy", note: "A historic building with views over the colorful desert." },
      { name: "Blue Mesa", level: "moderate", note: "A 1-mile paved loop that drops steeply into blue and purple badlands." }
    ],
    social: [
      { name: "Agate Bridge", level: "easy", why: "A stone log stretching across a small gully like a bridge." },
      { name: "Route 66 car", level: "easy", why: "A rusty 1932 Studebaker marks where Route 66 once crossed the park." }
    ],
    airports: [
      { label: "Nearest", code: "FLG", name: "Flagstaff Pulliam", drive: "about 2 hr", note: "" },
      { label: "Major", code: "PHX", name: "Phoenix Sky Harbor", drive: "about 3 hr 30 min", note: "" }
    ],
    driveTo: "Painted Desert Visitor Center",
    goodToKnow: "Taking even a tiny piece of petrified wood is against the law. Shops outside the park sell pieces collected on private land.",
    officialUrl: "https://www.nps.gov/pefo/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "carlsbad-caverns",
    name: "Carlsbad Caverns",
    states: ["New Mexico"],
    lat: 32.1479,
    lng: -104.5567,
    summary: "A gigantic underground cave full of stone formations, plus a summer bat flight.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Carlsbad_Caverns_National_Park_P1012870.jpg/1280px-Carlsbad_Caverns_National_Park_P1012870.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Carlsbad_Caverns_National_Park_P1012870.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Golden-lit stone columns and formations inside a huge cave."
    },
    bestMonths: [3, 4, 5, 9, 10, 11],
    weatherNote: "The cave stays about 56°F all year. Above ground, summers are hot.",
    crowdNote: "Summer weekends and holidays are busiest, with long lines for the elevator out.",
    mustSees: [
      { name: "Big Room Trail", level: "easy", note: "A mostly flat 1.25-mile loop through the largest cave room in North America. Take the elevator down." },
      { name: "Bat Flight Program", level: "easy", note: "From late May to October, watch thousands of bats spiral out of the cave at dusk." },
      { name: "Walnut Canyon Desert Drive", level: "easy", note: "A gravel scenic drive through the desert above the cave." },
      { name: "Natural Entrance Trail", level: "moderate", note: "Walk down into the cave through its huge mouth. Steep, but paved." },
      { name: "King's Palace tour", level: "moderate", note: "A ranger-led tour through richly decorated rooms. Book ahead." }
    ],
    social: [
      { name: "Rock of Ages", level: "easy", why: "A giant stone formation on the Big Room loop." },
      { name: "Hall of Giants", level: "easy", why: "Towering stone columns that make people look tiny." }
    ],
    airports: [
      { label: "Nearest and major", code: "ELP", name: "El Paso International", drive: "about 2 hr 30 min", note: "" }
    ],
    driveTo: "Carlsbad Caverns Visitor Center",
    goodToKnow: "Reserve a timed entry ticket at recreation.gov: it's strongly recommended and may be required on busy days. Guadalupe Mountains is only about 45 minutes away.",
    officialUrl: "https://www.nps.gov/cave/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "white-sands",
    name: "White Sands",
    states: ["New Mexico"],
    lat: 32.7872,
    lng: -106.3257,
    summary: "Rolling dunes of soft white gypsum sand that kids can sled down.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Gypsum_dunes_below_the_mountains%2C_White_Sands_National_Park%2C_New_Mexico.jpg/1280px-Gypsum_dunes_below_the_mountains%2C_White_Sands_National_Park%2C_New_Mexico.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Gypsum_dunes_below_the_mountains,_White_Sands_National_Park,_New_Mexico.jpg",
      credit: "Z3lvs",
      alt: "White gypsum sand dunes below distant mountains under a cloudy sky."
    },
    bestMonths: [3, 4, 5, 9, 10, 11],
    weatherNote: "Summers are hot, though the white sand stays cooler than you'd expect. Winter mornings are cold.",
    crowdNote: "Spring and fall weekends are busy.",
    mustSees: [
      { name: "Dune sledding", level: "easy", note: "Buy a plastic sled at the gift shop and slide down the dunes. Waxed sleds go fastest." },
      { name: "Dunes Drive", level: "easy", note: "An 8-mile road into the heart of the dunes." },
      { name: "Interdune Boardwalk", level: "easy", note: "A 0.4-mile accessible boardwalk with signs about desert life." },
      { name: "Playa Trail", level: "easy", note: "A short, flat trail to a dry lake bed." },
      { name: "Alkali Flat Trail", level: "hard", note: "A 5-mile loop over steep dunes with no shade. Bring lots of water." }
    ],
    social: [
      { name: "Sunset on the dunes", level: "easy", why: "The white sand turns pink and gold as the sun goes down." },
      { name: "Dune Life Nature Trail", level: "moderate", why: "A 1-mile loop over the dunes, looking for animal tracks." }
    ],
    airports: [
      { label: "Nearest and major", code: "ELP", name: "El Paso International", drive: "about 1 hr 30 min", note: "" }
    ],
    driveTo: "White Sands Visitor Center",
    goodToKnow: "Missile tests at the nearby range can close the park and Highway 70 for up to 3 hours. Check the park's alerts the day before.",
    officialUrl: "https://www.nps.gov/whsa/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "big-bend",
    name: "Big Bend",
    states: ["Texas"],
    lat: 29.2498,
    lng: -103.2502,
    summary: "Desert, mountains and the Rio Grande in one remote, starry park.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Big_Bend_National_Park_PB112599.jpg/1280px-Big_Bend_National_Park_PB112599.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Big_Bend_National_Park_PB112599.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Rugged desert mountains under a blue sky."
    },
    bestMonths: [1, 2, 3, 4, 11, 12],
    weatherNote: "Summers are extremely hot, often over 100°F along the river. Winter is mild.",
    crowdNote: "Spring break and Thanksgiving are very busy, and lodging books up months ahead.",
    mustSees: [
      { name: "Window View Trail", level: "easy", note: "A short paved loop in the Chisos Basin with a famous sunset view." },
      { name: "Ross Maxwell Scenic Drive", level: "easy", note: "A 30-mile drive past colorful rocks and viewpoints." },
      { name: "Hot Springs Historic Trail", level: "easy", note: "A short walk to a warm spring at the river's edge." },
      { name: "Santa Elena Canyon Trail", level: "moderate", note: "A 1.7-mile round trip into a canyon with 1,500-foot walls. You may need to wade a creek." },
      { name: "Boquillas Canyon Trail", level: "moderate", note: "A 1.4-mile round trip to where the Rio Grande enters a canyon." }
    ],
    social: [
      { name: "Balanced Rock", level: "moderate", why: "A huge boulder wedged between two rocks, on a 2.2-mile round trip hike." },
      { name: "Lost Mine Trail", level: "hard", why: "A 4.8-mile round trip to sweeping views of the Chisos Mountains." }
    ],
    airports: [
      { label: "Nearest", code: "MAF", name: "Midland International", drive: "about 3 hr 45 min", note: "" },
      { label: "Another option", code: "ELP", name: "El Paso International", drive: "about 4 hr 30 min", note: "" }
    ],
    driveTo: "Panther Junction Visitor Center",
    goodToKnow: "It's very remote, so fill up on gas whenever you can and carry extra water. A planned Chisos Basin closure for 2026 was put on hold, so check current conditions.",
    officialUrl: "https://www.nps.gov/bibe/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "guadalupe-mountains",
    name: "Guadalupe Mountains",
    states: ["Texas"],
    lat: 31.8913,
    lng: -104.8605,
    summary: "The highest mountains in Texas, desert springs and fall colors in a hidden canyon.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Guadalupe_Mountains_National_Park_P1012847.jpg/1280px-Guadalupe_Mountains_National_Park_P1012847.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Guadalupe_Mountains_National_Park_P1012847.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Rocky desert mountains with a bare tree in front."
    },
    bestMonths: [3, 4, 10, 11],
    weatherNote: "Winds can be very strong, especially in spring. Summers are hot.",
    crowdNote: "Quiet most of the year. McKittrick Canyon gets busy on fall color weekends.",
    mustSees: [
      { name: "Pine Springs Visitor Center", level: "easy", note: "Exhibits and the starting point for most trails." },
      { name: "Manzanita Spring", level: "easy", note: "A short, paved path to a small desert pond." },
      { name: "Smith Spring Trail", level: "moderate", note: "A 2.3-mile loop to a shady spring in the desert." },
      { name: "McKittrick Canyon", level: "moderate", note: "About 4.8 miles round trip to an old cabin, famous for red and gold leaves in late October." },
      { name: "Guadalupe Peak", level: "hard", note: "The highest point in Texas: an 8.4-mile round trip with a steep climb." }
    ],
    social: [
      { name: "El Capitan", level: "easy", why: "A giant cliff rising from the desert, seen from pullouts on Highway 62." },
      { name: "Devil's Hall", level: "moderate", why: "A narrow canyon with a natural rock staircase." }
    ],
    airports: [
      { label: "Nearest and major", code: "ELP", name: "El Paso International", drive: "about 1 hr 45 min", note: "" }
    ],
    driveTo: "Pine Springs Visitor Center",
    goodToKnow: "There are no gas stations or restaurants near the park. Carlsbad Caverns is only about 45 minutes away, so many families visit both.",
    officialUrl: "https://www.nps.gov/gumo/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "canyonlands",
    name: "Canyonlands",
    states: ["Utah"],
    lat: 38.3269,
    lng: -109.8783,
    summary: "Huge canyons carved by the Colorado and Green Rivers, seen from mesa-top overlooks.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Canyonlands_National_Park_Vista.jpg/1280px-Canyonlands_National_Park_Vista.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Canyonlands_National_Park_Vista.jpg",
      credit: "Julianibarra",
      alt: "Red rock cliffs and deep canyons stretching to the horizon."
    },
    bestMonths: [4, 5, 9, 10],
    weatherNote: "Summer is hot. Winter can bring snow on the mesa top.",
    crowdNote: "Island in the Sky is the busiest area. The Needles is much quieter.",
    mustSees: [
      { name: "Grand View Point", level: "easy", note: "A short paved walk to one of the biggest canyon views anywhere." },
      { name: "Green River Overlook", level: "easy", note: "A roadside view of the winding Green River far below." },
      { name: "Island in the Sky Visitor Center", level: "easy", note: "Exhibits, junior ranger books and a canyon view out back." },
      { name: "Upheaval Dome", level: "moderate", note: "A 1-mile round trip to a mysterious crater." },
      { name: "Cave Spring Trail", level: "moderate", note: "In the Needles, a short loop past an old cowboy camp, with two ladders." }
    ],
    social: [
      { name: "Mesa Arch at sunrise", level: "easy", why: "A short walk to an arch on the cliff edge that glows orange at sunrise." },
      { name: "Shafer Canyon Overlook", level: "easy", why: "A dizzying dirt road zigzags down the cliffs below." }
    ],
    airports: [
      { label: "Nearest", code: "CNY", name: "Canyonlands Regional, Moab", drive: "about 30 min", note: "Small airport with few flights." },
      { label: "Major", code: "SLC", name: "Salt Lake City International", drive: "about 4 hr", note: "" }
    ],
    driveTo: "Island in the Sky Visitor Center",
    goodToKnow: "The park's areas aren't connected by roads inside the park. Island in the Sky is closest to Moab and Arches. There's no food or water for sale.",
    officialUrl: "https://www.nps.gov/cany/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "black-canyon",
    name: "Black Canyon of the Gunnison",
    states: ["Colorado"],
    lat: 38.5754,
    lng: -107.7416,
    summary: "A narrow canyon so deep and steep that sunlight barely reaches the river.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Soft_light_on_Painted_Wall_%2812359233-510c-41e2-9b8c-4702b68c07c1%29.jpg/1280px-Soft_light_on_Painted_Wall_%2812359233-510c-41e2-9b8c-4702b68c07c1%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Soft_light_on_Painted_Wall_(12359233-510c-41e2-9b8c-4702b68c07c1).jpg",
      credit: "National Park Service",
      alt: "The striped Painted Wall cliff in soft light above a deep, dark canyon."
    },
    bestMonths: [5, 6, 7, 8, 9, 10],
    weatherNote: "South Rim Road closes past the visitor center in winter. Summers are pleasant on the rim.",
    crowdNote: "Uncrowded most of the year.",
    mustSees: [
      { name: "South Rim Drive overlooks", level: "easy", note: "A 7-mile road with 12 overlooks, most a short walk from parking." },
      { name: "Painted Wall View", level: "easy", note: "See Colorado's tallest cliff, streaked with pink stripes." },
      { name: "Gunnison Point", level: "easy", note: "A short path from the visitor center to a big canyon view." },
      { name: "Rim Rock Nature Trail", level: "easy", note: "A 1-mile round trip along the rim with gentle ups and downs." },
      { name: "Warner Point Trail", level: "moderate", note: "A 1.5-mile round trip at the end of the road with views in every direction." }
    ],
    social: [
      { name: "Chasm View", level: "easy", why: "A sheer drop into the narrowest part of the canyon. Hold children's hands." },
      { name: "East Portal Road", level: "easy", why: "A very steep, winding road down to the river at the canyon bottom. Closed in winter." }
    ],
    airports: [
      { label: "Nearest", code: "MTJ", name: "Montrose Regional", drive: "about 30 min", note: "" },
      { label: "Major", code: "DEN", name: "Denver International", drive: "about 5 hr 30 min", note: "" }
    ],
    driveTo: "South Rim Visitor Center",
    goodToKnow: "Many overlooks have steep drop-offs with low railings or none. Keep kids close and stay on the trails.",
    officialUrl: "https://www.nps.gov/blca/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "great-sand-dunes",
    name: "Great Sand Dunes",
    states: ["Colorado"],
    lat: 37.7916,
    lng: -105.5943,
    summary: "The tallest sand dunes in North America, with a seasonal creek for splashing.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Climbing_a_high_dune%2C_Great_Sand_Dunes_National_Park%2C_2009.jpg/1280px-Climbing_a_high_dune%2C_Great_Sand_Dunes_National_Park%2C_2009.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Climbing_a_high_dune,_Great_Sand_Dunes_National_Park,_2009.jpg",
      credit: "DimiTalen",
      alt: "Hikers climbing a tall sand dune with mountains behind."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "Sand can reach 150°F on summer afternoons, so go early or late. Medano Creek usually flows in May and June.",
    crowdNote: "Late May and June weekends are busiest, while the creek is flowing.",
    mustSees: [
      { name: "Medano Creek", level: "easy", note: "A shallow creek at the foot of the dunes, perfect for splashing, usually May to June." },
      { name: "Visitor center and dune views", level: "easy", note: "Exhibits and a short paved path with views of the dunes." },
      { name: "Sand sledding", level: "moderate", note: "Rent special sand sleds or boards outside the park and slide down the dunes." },
      { name: "Zapata Falls", level: "moderate", note: "Just outside the park, wade into a crack in the rock to find a hidden waterfall." },
      { name: "High Dune", level: "hard", note: "A steep climb in soft sand to a 700-foot dune top. There's no trail." }
    ],
    social: [
      { name: "Sunset on the dunes", level: "easy", why: "Long shadows ripple across the sand as the sun goes down." },
      { name: "Milky Way over the dunes", level: "easy", why: "The park has very dark skies, with amazing stars on clear nights." }
    ],
    airports: [
      { label: "Nearest", code: "ALS", name: "San Luis Valley Regional, Alamosa", drive: "about 45 min", note: "Small airport with few flights." },
      { label: "Major", code: "DEN", name: "Denver International", drive: "about 4 hr", note: "" }
    ],
    driveTo: "Great Sand Dunes Visitor Center",
    goodToKnow: "Wear closed shoes: hot sand can burn bare feet in summer. Get off the dunes when thunderstorms roll in.",
    officialUrl: "https://www.nps.gov/grsa/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "mesa-verde",
    name: "Mesa Verde",
    states: ["Colorado"],
    lat: 37.2309,
    lng: -108.4618,
    summary: "Cliff dwellings built by Ancestral Pueblo people more than 700 years ago.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Canyon%2C_Mesa_Verde_National_Park%2C_Mancos%2C_CO_-_28221022468.jpg/1280px-Canyon%2C_Mesa_Verde_National_Park%2C_Mancos%2C_CO_-_28221022468.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Canyon,_Mesa_Verde_National_Park,_Mancos,_CO_-_28221022468.jpg",
      credit: "w_lemay",
      alt: "A deep canyon with green mesa tops and stone cliffs under a blue sky."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "Cliff dwelling tours run only from about May to October. Winter brings snow.",
    crowdNote: "Summer tours sell out every day.",
    mustSees: [
      { name: "Cliff Palace Overlook", level: "easy", note: "See the largest cliff dwelling from the rim. No tour needed." },
      { name: "Spruce Tree House Overlook", level: "easy", note: "A well-preserved cliff dwelling seen from the rim near the museum." },
      { name: "Chapin Mesa Archeological Museum", level: "easy", note: "Models and objects telling the story of the people who lived here." },
      { name: "Cliff Palace tour", level: "moderate", note: "A ranger-led tour with ladders and steps into the dwelling." },
      { name: "Balcony House tour", level: "hard", note: "Climb a 32-foot ladder and crawl through a narrow tunnel. Not for anyone afraid of heights." }
    ],
    social: [
      { name: "Square Tower House", level: "easy", why: "A tall stone tower tucked under a cliff, seen from the Mesa Top Loop." },
      { name: "Sun Temple", level: "easy", why: "A mysterious D-shaped stone building on the mesa top." }
    ],
    airports: [
      { label: "Nearest", code: "DRO", name: "Durango-La Plata County", drive: "about 1 hr 15 min", note: "" },
      { label: "Major", code: "ABQ", name: "Albuquerque International Sunport", drive: "about 4 hr 30 min", note: "" }
    ],
    driveTo: "Mesa Verde Visitor and Research Center",
    goodToKnow: "Tour tickets go on sale 14 days ahead on recreation.gov and sell out fast. The road to the cliff dwellings is long and winding, about 45 minutes from the entrance.",
    officialUrl: "https://www.nps.gov/meve/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "theodore-roosevelt",
    name: "Theodore Roosevelt",
    states: ["North Dakota"],
    lat: 46.979,
    lng: -103.5387,
    summary: "Colorful badlands where bison, wild horses and prairie dogs roam.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/View_of_Theodore_Roosevelt_National_Park.jpg/1280px-View_of_Theodore_Roosevelt_National_Park.jpg",
      page: "https://commons.wikimedia.org/wiki/File:View_of_Theodore_Roosevelt_National_Park.jpg",
      credit: "Mark Hoffman, National Park Service",
      alt: "A wide view of green and tan badlands and a river valley."
    },
    bestMonths: [5, 6, 7, 8, 9],
    weatherNote: "Summers are warm with thunderstorms. Winters are bitterly cold.",
    crowdNote: "Summer is busiest, but it rarely feels crowded.",
    mustSees: [
      { name: "South Unit Scenic Loop Drive", level: "easy", note: "A 36-mile loop that reopened in late 2025 after six years of repairs." },
      { name: "Prairie dog towns", level: "easy", note: "Watch prairie dogs pop up right next to the road." },
      { name: "Painted Canyon Overlook", level: "easy", note: "A view over colorful badlands, right off Interstate 94." },
      { name: "Wind Canyon Trail", level: "easy", note: "A short trail to a view over a bend in the Little Missouri River." },
      { name: "Maltese Cross Cabin", level: "easy", note: "Theodore Roosevelt's restored ranch cabin, behind the visitor center." }
    ],
    social: [
      { name: "Wild horses", level: "easy", why: "Bands of wild horses roam the South Unit and are a favorite photo." },
      { name: "River Bend Overlook", level: "easy", why: "A stone shelter perched above a sweeping bend in the river, in the North Unit." }
    ],
    airports: [
      { label: "Nearest", code: "DIK", name: "Dickinson Theodore Roosevelt Regional", drive: "about 45 min", note: "Small airport with few flights." },
      { label: "Another option", code: "BIS", name: "Bismarck Municipal", drive: "about 2 hr", note: "" }
    ],
    driveTo: "Medora (South Unit)",
    goodToKnow: "The North and South Units are about an hour apart. Bison are big and fast, so stay at least 25 yards away.",
    officialUrl: "https://www.nps.gov/thro/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "wind-cave",
    name: "Wind Cave",
    states: ["South Dakota"],
    lat: 43.5724,
    lng: -103.4839,
    summary: "One of the world's longest caves, under a prairie full of bison.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Bison_in_yellow_sweetclover%2C_Wind_Cave_National_Park%2C_2009.jpg/1280px-Bison_in_yellow_sweetclover%2C_Wind_Cave_National_Park%2C_2009.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Bison_in_yellow_sweetclover,_Wind_Cave_National_Park,_2009.jpg",
      credit: "DimiTalen",
      alt: "Bison grazing in a field of yellow wildflowers."
    },
    bestMonths: [5, 6, 7, 8, 9],
    weatherNote: "The cave stays about 54°F all year. Summer days on the prairie are warm with storms.",
    crowdNote: "Summer cave tours fill up, especially near the Mount Rushmore crowds.",
    mustSees: [
      { name: "Garden of Eden cave tour", level: "easy", note: "The shortest and easiest tour, about 1 hour with about 150 stairs." },
      { name: "Wildlife drive", level: "easy", note: "Drive Highway 87 through the park to see bison, pronghorn and prairie dogs." },
      { name: "Visitor center", level: "easy", note: "Exhibits about the cave and the prairie above it." },
      { name: "Natural Entrance cave tour", level: "moderate", note: "See the small hole where the cave 'breathes', then about 300 stairs, mostly down." },
      { name: "Rankin Ridge Trail", level: "moderate", note: "A 1-mile loop to the highest point in the park and a fire tower." }
    ],
    social: [
      { name: "Boxwork", level: "easy", why: "Thin crisscrossing rock fins on the cave ceiling, rarely found anywhere else." },
      { name: "Bison on the prairie", level: "easy", why: "Herds often graze right beside the road." }
    ],
    airports: [
      { label: "Nearest and major", code: "RAP", name: "Rapid City Regional", drive: "about 1 hr", note: "" }
    ],
    driveTo: "Wind Cave Visitor Center",
    goodToKnow: "Cave tours depend on the elevators, which have broken down in the past, so check tour status before you go. Mount Rushmore is about 45 minutes away.",
    officialUrl: "https://www.nps.gov/wica/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "gateway-arch",
    name: "Gateway Arch",
    states: ["Missouri"],
    lat: 38.6247,
    lng: -90.1848,
    summary: "A 630-foot steel arch in downtown St. Louis, with a tiny tram to the top.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/St._Louis_Skyline_Gateway_Arch_The_Thunderbirds_June_12%2C_2017.jpg/1280px-St._Louis_Skyline_Gateway_Arch_The_Thunderbirds_June_12%2C_2017.jpg",
      page: "https://commons.wikimedia.org/wiki/File:St._Louis_Skyline_Gateway_Arch_The_Thunderbirds_June_12,_2017.jpg",
      credit: "Tech. Sgt. Christopher Boitz, U.S. Air Force",
      alt: "The Gateway Arch and the St. Louis skyline beside the Mississippi River."
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "Summers are hot and humid. Everything important is indoors, so it works year round.",
    crowdNote: "Summer weekends and holidays are busiest. Tram tickets often sell out.",
    mustSees: [
      { name: "Museum at the Gateway Arch", level: "easy", note: "Free exhibits under the arch about westward expansion." },
      { name: "Arch grounds", level: "easy", note: "Walk paved paths around the base and the park along the river." },
      { name: "Documentary film", level: "easy", note: "A short film about how the arch was built." },
      { name: "Riverboat cruise", level: "easy", note: "A one-hour cruise on the Mississippi River." },
      { name: "Tram to the top", level: "moderate", note: "A 4-minute ride in a small pod to windows 630 feet up. Tight for anyone afraid of small spaces." }
    ],
    social: [
      { name: "Looking straight up", level: "easy", why: "Stand at one leg of the arch and look up the shiny steel." },
      { name: "View from across the river", level: "easy", why: "Malcolm W. Martin Park in Illinois frames the whole arch and skyline." }
    ],
    airports: [
      { label: "Nearest and major", code: "STL", name: "St. Louis Lambert International", drive: "about 20 min", note: "" }
    ],
    driveTo: "Gateway Arch",
    goodToKnow: "The grounds and museum are free. Buy tram tickets online ahead of time. Everyone goes through a security check to enter.",
    officialUrl: "https://www.nps.gov/jeff/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "isle-royale",
    name: "Isle Royale",
    states: ["Michigan"],
    lat: 48.0,
    lng: -88.9,
    summary: "A wild island in Lake Superior with moose, wolves and no cars.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Isle_Royale_National_Park_ISRO2826.jpg/1280px-Isle_Royale_National_Park_ISRO2826.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Isle_Royale_National_Park_ISRO2826.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "A rocky, forested shoreline on Lake Superior."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "Cool even in summer, with fog and wind on the lake. Bring layers and rain gear.",
    crowdNote: "One of the least visited parks. Ferry seats and the lodge book up early.",
    mustSees: [
      { name: "Ferry ride", level: "easy", note: "A 3 to 6 hour boat ride from Michigan or Minnesota, depending on the port." },
      { name: "Rock Harbor", level: "easy", note: "The main village, with a lodge, store and boat tours." },
      { name: "Rock Harbor Lighthouse", level: "easy", note: "Reached on a boat tour, with a small museum inside." },
      { name: "Moose watching", level: "easy", note: "Moose often feed in marshes and shallow bays." },
      { name: "Scoville Point Trail", level: "moderate", note: "A 4.2-mile loop along rocky shoreline from Rock Harbor." }
    ],
    social: [
      { name: "Northern lights", level: "easy", why: "Dark skies over the lake are good for seeing the aurora." },
      { name: "Ojibway Tower", level: "hard", why: "A fire tower with views across the island and the lake." }
    ],
    airports: [
      { label: "Nearest", code: "CMX", name: "Houghton County Memorial", drive: "about 10 min to the Houghton ferry", note: "Small airport with few flights." },
      { label: "Major", code: "MSP", name: "Minneapolis–Saint Paul International", drive: "about 5 hr to the Grand Portage ferry", note: "" }
    ],
    driveTo: "Houghton ferry dock",
    goodToKnow: "You can only get there by ferry or seaplane, and the park is closed from November 1 to April 15. Book ferries and the Rock Harbor Lodge months ahead.",
    officialUrl: "https://www.nps.gov/isro/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "voyageurs",
    name: "Voyageurs",
    states: ["Minnesota"],
    lat: 48.4841,
    lng: -92.8271,
    summary: "A water park in the north woods, explored by boat and canoe.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Voyageurs_National_Park_VOYA9501.jpg/1280px-Voyageurs_National_Park_VOYA9501.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Voyageurs_National_Park_VOYA9501.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Calm lake water with rocky, pine-covered islands."
    },
    bestMonths: [6, 7, 8, 9],
    weatherNote: "Summers are mild. Winters are very cold, and the lakes freeze.",
    crowdNote: "Rarely crowded.",
    mustSees: [
      { name: "Rainy Lake Visitor Center", level: "easy", note: "Exhibits, junior ranger books and boat tour departures." },
      { name: "Kettle Falls boat tour", level: "easy", note: "A ranger-led tour to a historic hotel only reachable by water." },
      { name: "Oberholtzer Trail", level: "easy", note: "A short trail through the forest near the visitor center." },
      { name: "Ellsworth Rock Gardens", level: "easy", note: "Terraced gardens with rock sculptures, reached by boat." },
      { name: "Canoeing and kayaking", level: "moderate", note: "Paddle calm bays. Rent boats or join a ranger canoe trip." }
    ],
    social: [
      { name: "Northern lights", level: "easy", why: "Very dark skies make the aurora a common sight in fall and winter." },
      { name: "Loons on the lake", level: "easy", why: "Listen for their haunting calls at dawn and dusk." }
    ],
    airports: [
      { label: "Nearest", code: "INL", name: "Falls International, International Falls", drive: "about 20 min", note: "Small airport with few flights." },
      { label: "Major", code: "MSP", name: "Minneapolis–Saint Paul International", drive: "about 5 hr", note: "" }
    ],
    driveTo: "Rainy Lake Visitor Center",
    goodToKnow: "Most of the park is water, so plan at least one boat tour. Bring bug spray in early summer.",
    officialUrl: "https://www.nps.gov/voya/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "mammoth-cave",
    name: "Mammoth Cave",
    states: ["Kentucky"],
    lat: 37.1862,
    lng: -86.1,
    summary: "The world's longest known cave system, with ranger tours for every age.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Mammoth_Cave_Nat_Park_banner.jpg/1280px-Mammoth_Cave_Nat_Park_banner.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Mammoth_Cave_Nat_Park_banner.jpg",
      credit: "National Park Service",
      alt: "Lit stone formations inside Mammoth Cave."
    },
    bestMonths: [4, 5, 6, 9, 10],
    weatherNote: "The cave stays about 54°F all year, so bring a jacket even in summer.",
    crowdNote: "Summer and holiday weekends are busiest, and popular tours sell out.",
    mustSees: [
      { name: "Frozen Niagara tour", level: "easy", note: "A short tour to a giant 'waterfall' of stone. Good for young kids." },
      { name: "Green River Ferry", level: "easy", note: "A tiny car ferry across the river." },
      { name: "Heritage Trail", level: "easy", note: "An accessible boardwalk near the visitor center." },
      { name: "Historic tour", level: "moderate", note: "About 2 hours through huge passages with lots of stairs." },
      { name: "Domes and Dripstones tour", level: "moderate", note: "Hundreds of stairs into tall domes and decorated rooms." }
    ],
    social: [
      { name: "Historic Entrance", level: "easy", why: "Cool air pours out of the big cave mouth, a short walk from the visitor center." }
    ],
    airports: [
      { label: "Nearest", code: "BNA", name: "Nashville International", drive: "about 1 hr 30 min", note: "" },
      { label: "Another option", code: "SDF", name: "Louisville Muhammad Ali International", drive: "about 1 hr 30 min", note: "" }
    ],
    driveTo: "Mammoth Cave Visitor Center",
    goodToKnow: "You can only enter the cave on a ranger tour. Book on recreation.gov ahead of time, because tours change with the season and sell out.",
    officialUrl: "https://www.nps.gov/maca/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "new-river-gorge",
    name: "New River Gorge",
    states: ["West Virginia"],
    lat: 38.07,
    lng: -81.08,
    summary: "A deep, forested gorge with a famous bridge, whitewater and old mining towns.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/New_River_Gorge_and_Bridge.jpg/1280px-New_River_Gorge_and_Bridge.jpg",
      page: "https://commons.wikimedia.org/wiki/File:New_River_Gorge_and_Bridge.jpg",
      credit: "Ken Thomas",
      alt: "A steel arch bridge high above a river in a wooded gorge."
    },
    bestMonths: [5, 6, 9, 10],
    weatherNote: "Summers are warm and humid. Fall colors peak in mid-October.",
    crowdNote: "Busy on summer and fall weekends, very busy on Bridge Day in October.",
    mustSees: [
      { name: "Canyon Rim Visitor Center", level: "easy", note: "Exhibits and a boardwalk to a classic view of the bridge." },
      { name: "Fayette Station Road", level: "easy", note: "A narrow, twisting road down to the river and under the bridge." },
      { name: "Grandview", level: "easy", note: "A big overlook above a bend in the river." },
      { name: "Thurmond", level: "easy", note: "A tiny historic railroad town." },
      { name: "Long Point Trail", level: "moderate", note: "A 3.2-mile round trip to a rock point facing the bridge." }
    ],
    social: [
      { name: "Bridge Walk", level: "hard", why: "A guided walk on a catwalk under the bridge, 851 feet above the river. Ages 10 and up." },
      { name: "Sandstone Falls", level: "easy", why: "A wide waterfall with a boardwalk across little islands." }
    ],
    airports: [
      { label: "Nearest", code: "CRW", name: "West Virginia International Yeager, Charleston", drive: "about 1 hr", note: "" }
    ],
    driveTo: "Canyon Rim Visitor Center",
    goodToKnow: "Whitewater rafting companies have age limits for the big rapids, but gentler trips work for kids. On Bridge Day (the third Saturday of October) the bridge closes to cars.",
    officialUrl: "https://www.nps.gov/neri/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "congaree",
    name: "Congaree",
    states: ["South Carolina"],
    lat: 33.7948,
    lng: -80.7821,
    summary: "A boardwalk through a giant old-growth forest in a river floodplain.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Congaree_National_Park_is_located_in_South_Carolina_and_was_added_to_the_Network_in_2020._During_the_Civil_War%2C_the_floodplain_%286697d8d3-80a5-4c87-8624-697c3c21ce72%29.jpg/1280px-thumbnail.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Congaree_National_Park_is_located_in_South_Carolina_and_was_added_to_the_Network_in_2020._During_the_Civil_War,_the_floodplain_(6697d8d3-80a5-4c87-8624-697c3c21ce72).jpg",
      credit: "National Park Service",
      alt: "A wooden boardwalk through a green swamp forest."
    },
    bestMonths: [3, 4, 5, 10, 11],
    weatherNote: "Summers are hot, humid and buggy. Spring and fall are pleasant.",
    crowdNote: "Quiet most of the year, except during the firefly event in May.",
    mustSees: [
      { name: "Boardwalk Loop", level: "easy", note: "A 2.6-mile boardwalk through towering trees. Stroller friendly." },
      { name: "Harry Hampton Visitor Center", level: "easy", note: "Exhibits, junior ranger books and maps." },
      { name: "Weston Lake Loop", level: "moderate", note: "A 4.4-mile loop past a quiet lake, often muddy." },
      { name: "Cedar Creek canoe trail", level: "moderate", note: "Paddle a calm creek under big trees. Join a ranger trip or rent a canoe outside the park." }
    ],
    social: [
      { name: "Synchronous fireflies", level: "easy", why: "In mid-May, fireflies blink together. Entry is by lottery." },
      { name: "Cypress knees", level: "easy", why: "Knobby wooden 'knees' poke up from the swamp around the trees." }
    ],
    airports: [
      { label: "Nearest", code: "CAE", name: "Columbia Metropolitan", drive: "about 30 min", note: "" },
      { label: "Major", code: "CLT", name: "Charlotte Douglas International", drive: "about 1 hr 45 min", note: "" }
    ],
    driveTo: "Harry Hampton Visitor Center",
    goodToKnow: "Parts of the boardwalk and trails close when the river floods. Bring bug spray, especially from spring to fall.",
    officialUrl: "https://www.nps.gov/cong/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "biscayne",
    name: "Biscayne",
    states: ["Florida"],
    lat: 25.4824,
    lng: -80.2083,
    summary: "Turquoise bay, coral reefs and little islands near Miami.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Biscayne_National_Park_H-adams_key_sunset.jpg/1280px-Biscayne_National_Park_H-adams_key_sunset.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Biscayne_National_Park_H-adams_key_sunset.jpg",
      credit: "National Park Service Digital Image Archives",
      alt: "Sunset over calm water and palm trees on a small key."
    },
    bestMonths: [12, 1, 2, 3, 4],
    weatherNote: "Winter is dry and pleasant. Summer is hot with daily storms, and hurricane season runs June to November.",
    crowdNote: "Rarely crowded on land. Weekends bring lots of private boats.",
    mustSees: [
      { name: "Dante Fascell Visitor Center", level: "easy", note: "Exhibits, a waterfront walk and the starting point for boat tours." },
      { name: "Boca Chita Key", level: "easy", note: "A tiny island with a lighthouse, reached on a boat tour." },
      { name: "Paddling the mangroves", level: "moderate", note: "Rent a kayak or canoe and paddle along the shore." },
      { name: "Snorkel tour", level: "moderate", note: "See coral and colorful fish on a guided boat trip. Strong swimmers only." },
      { name: "Maritime Heritage Trail", level: "hard", note: "An underwater trail of shipwrecks for experienced snorkelers and divers." }
    ],
    social: [
      { name: "Boca Chita Lighthouse", level: "easy", why: "A little stone lighthouse on a bright blue harbor." },
      { name: "Stiltsville", level: "easy", why: "Houses on stilts in the middle of the bay, seen on boat tours." }
    ],
    airports: [
      { label: "Nearest", code: "MIA", name: "Miami International", drive: "about 45 min", note: "" },
      { label: "Another option", code: "FLL", name: "Fort Lauderdale–Hollywood International", drive: "about 1 hr 15 min", note: "" }
    ],
    driveTo: "Dante Fascell Visitor Center",
    goodToKnow: "Most of the park is water, so book a boat tour to see more than the visitor center. Everglades is only about 45 minutes away.",
    officialUrl: "https://www.nps.gov/bisc/index.htm",
    lastChecked: "December 2026"
  },
  {
    id: "dry-tortugas",
    name: "Dry Tortugas",
    states: ["Florida"],
    lat: 24.6285,
    lng: -82.8732,
    summary: "A huge brick fort on a tiny island, 70 miles west of Key West.",
    photo: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Fort_Jefferson_at_Dry_Tortugas_National_Park%2C_Florida_%28c285c18f-e73b-4cd5-8af1-eca100fc891d%29.jpg/1280px-Fort_Jefferson_at_Dry_Tortugas_National_Park%2C_Florida_%28c285c18f-e73b-4cd5-8af1-eca100fc891d%29.jpg",
      page: "https://commons.wikimedia.org/wiki/File:Fort_Jefferson_at_Dry_Tortugas_National_Park,_Florida_(c285c18f-e73b-4cd5-8af1-eca100fc891d).jpg",
      credit: "National Park Service",
      alt: "Fort Jefferson's brick walls surrounded by turquoise water."
    },
    bestMonths: [12, 1, 2, 3, 4, 5],
    weatherNote: "Winter and spring are calmer. Summer is hot, and hurricane season runs June to November.",
    crowdNote: "Visitor numbers are limited by the ferry, which often sells out.",
    mustSees: [
      { name: "Ferry from Key West", level: "easy", note: "A 2-hour 15-minute ride on the Yankee Freedom, with breakfast and lunch included." },
      { name: "Fort Jefferson", level: "easy", note: "Walk through the brick arches of one of the biggest forts in the country." },
      { name: "Top of the fort", level: "moderate", note: "Climb spiral stairs for views over the moat and the sea." },
      { name: "Snorkeling", level: "moderate", note: "Snorkel from the beach along the moat wall. Gear comes with the ferry." }
    ],
    social: [
      { name: "Moat wall", level: "easy", why: "A walkway between the red brick fort and bright turquoise water." }
    ],
    airports: [
      { label: "Nearest", code: "EYW", name: "Key West International", drive: "about 10 min to the ferry", note: "" },
      { label: "Major", code: "MIA", name: "Miami International", drive: "about 3 hr 30 min to Key West", note: "" }
    ],
    driveTo: "Key West ferry terminal",
    goodToKnow: "You can only get there by ferry, seaplane or private boat. There's no food, water or store on the island except on the ferry. The ferry skips some days for maintenance, so check its schedule.",
    officialUrl: "https://www.nps.gov/drto/index.htm",
    lastChecked: "December 2026"
  }
];
