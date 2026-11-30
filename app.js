// Home page: filters, map and park cards.

const ALL_STATES = ["Alabama", "Alaska", "American Samoa", "Arizona", "Arkansas", "California",
  "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois",
  "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts",
  "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
  "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota",
  "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "U.S. Virgin Islands", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming"];

// States and territories that have at least one of the 63 national parks.
const STATES_WITH_PARKS = ["Alaska", "American Samoa", "Arizona", "Arkansas", "California",
  "Colorado", "Florida", "Hawaii", "Idaho", "Indiana", "Kentucky", "Maine", "Michigan",
  "Minnesota", "Missouri", "Montana", "Nevada", "New Mexico", "North Carolina",
  "North Dakota", "Ohio", "Oregon", "South Carolina", "South Dakota", "Tennessee", "Texas",
  "U.S. Virgin Islands", "Utah", "Virginia", "Washington", "West Virginia", "Wyoming"];

const stateSelect = document.getElementById("state");
const monthSelect = document.getElementById("month");
const littleKids = document.getElementById("little-kids");
const clearButton = document.getElementById("clear");
const cards = document.getElementById("cards");
const status = document.getElementById("status");

let map;
let pins;
let shownParks = [];

const parkLink = park => `park.html?id=${park.id}`;

function setUpMap() {
  // If the map library did not load, the park list still works.
  if (typeof L === "undefined") {
    document.getElementById("map").textContent = "The map could not load. The park list below still works.";
    return;
  }
  // OpenStreetMap blocks map pictures for pages opened straight from a folder
  // (their address starts with file://), so explain that instead of showing errors.
  if (location.protocol === "file:") {
    document.getElementById("map").textContent =
      "The map only works when the site runs from a web address, such as http://localhost:5518. " +
      "The park list below still works.";
    return;
  }
  // zoomSnap allows in-between zoom levels, so the pins fill small screens better.
  map = L.map("map", { scrollWheelZoom: false, zoomSnap: 0.25 });
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 17,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);
  pins = L.layerGroup().addTo(map);
  // Zoom again if the map changes size, for example when a phone is rotated.
  map.on("resize", fitMap);
}

// Parks in the lower 48 states. Hawaii (and later Alaska) are far away, and fitting
// them in would zoom the map out so much that the mainland pins pile up.
const inLower48 = park => park.lng > -130 && park.lat > 24 && park.lat < 50;

// Zoom and move the map so the shown parks are visible.
function fitMap() {
  if (shownParks.length > 0) {
    const mainland = shownParks.filter(inLower48);
    const focus = mainland.length > 0 ? mainland : shownParks;
    map.fitBounds(focus.map(p => [p.lat, p.lng]), { padding: [30, 45], maxZoom: 6 });
  } else {
    map.setView([39.5, -98.35], 3);
  }
}

function showPins(parks) {
  if (!map) return;
  pins.clearLayers();
  for (const park of parks) {
    const preview = el("div", { class: "preview" },
      parkPhoto(park),
      el("strong", {}, park.name),
      el("span", {}, park.states.join(", ")),
      el("span", {}, `Best: ${monthList(park.bestMonths)}`),
      el("a", { href: parkLink(park) }, "See details →"));
    L.marker([park.lat, park.lng], { title: park.name, alt: park.name })
      .bindPopup(preview, { minWidth: 200 })
      .addTo(pins);
  }
  shownParks = parks;
  fitMap();
}

function parkCard(park) {
  return el("li", { class: "card" },
    el("div", { class: "card-media" },
      parkPhoto(park),
      el("span", { class: "state-chip" }, park.states.join(" · "))),
    el("div", { class: "card-body" },
      el("h3", {}, el("a", { href: parkLink(park) }, park.name)),
      el("p", {}, park.summary),
      el("div", {},
        el("span", { class: "label-small" }, "Best months"),
        el("ul", { class: "month-chips" },
          ...park.bestMonths.map(n => el("li", {}, MONTHS[n - 1].slice(0, 3))))),
      el("a", { class: "button", href: parkLink(park), "aria-label": `Explore ${park.name}` },
        "Explore ", el("span", { "aria-hidden": "true" }, "→"))));
}

// A park is good for little kids when enough of its must sees are rated Easy.
const EASY_NEEDED = 3;
const goodForLittleKids = park =>
  park.mustSees.filter(place => place.level === "easy").length >= EASY_NEEDED;

function statusMessage(state, inState, parks) {
  const count = parks.length;
  if (count > 0) {
    const message = `Showing ${count} ${count === 1 ? "park" : "parks"}`;
    // Tell people when some pins are outside the map view.
    const offMap = parks.some(p => !inLower48(p)) && parks.some(inLower48);
    return offMap ? `${message} · zoom out to see Hawaiʻi` : message;
  }
  if (state && !STATES_WITH_PARKS.includes(state)) {
    return `${state} has no national park. Try a neighboring state!`;
  }
  if (state && inState === 0) {
    return `We haven't added the parks in ${state} yet. They're coming soon.`;
  }
  return "No parks match these filters. Try changing or clearing one.";
}

function update() {
  const state = stateSelect.value;
  const month = Number(monthSelect.value); // 0 means any month
  const inState = PARKS.filter(p => !state || p.states.includes(state));
  const parks = inState.filter(p =>
    (!month || p.bestMonths.includes(month)) &&
    (!littleKids.checked || goodForLittleKids(p)));
  cards.replaceChildren(...parks.map(parkCard));
  status.textContent = statusMessage(state, inState.length, parks);
  clearButton.hidden = !state && !month && !littleKids.checked;
  showPins(parks);
}

function clearFilters() {
  stateSelect.value = "";
  monthSelect.value = "";
  littleKids.checked = false;
  update();
  stateSelect.focus();
}

for (const name of ALL_STATES) stateSelect.append(el("option", { value: name }, name));
MONTHS.forEach((name, index) => monthSelect.append(el("option", { value: index + 1 }, name)));
for (const control of [stateSelect, monthSelect, littleKids]) control.addEventListener("change", update);
clearButton.addEventListener("click", clearFilters);
setUpMap();
update();
