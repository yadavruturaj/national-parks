// Detail page: shows the park named in the address, for example park.html?id=zion

const id = new URLSearchParams(location.search).get("id");
const park = PARKS.find(p => p.id === id);
const box = document.getElementById("park");

// A kid rating. Hovering over it, tabbing to it or tapping it shows what it means.
function ratingBadge(level) {
  const rating = LEVELS[level];
  return el("button", {
    type: "button",
    class: `badge ${level} has-tip`,
    "aria-label": `${rating.label}: ${rating.meaning}`
  },
    rating.label,
    el("span", { class: "tip", "aria-hidden": "true" }, rating.meaning));
}

// A list of places, each with its kid rating and one line of text.
function placeList(places, textKey) {
  return el("ul", { class: "places" }, ...places.map(place =>
    el("li", { class: "place" },
      ratingBadge(place.level),
      el("h3", {}, place.name),
      el("p", {}, place[textKey]))));
}

// Twelve boxes, one per month. Good months are green and ticked.
function monthBar(bestMonths) {
  return el("ol", { class: "months" }, ...MONTHS.map((name, index) => {
    const good = bestMonths.includes(index + 1);
    return el("li", { class: good ? "good" : "", "aria-label": `${name}: ${good ? "good time to visit" : "not a top month"}` },
      el("span", {}, name.slice(0, 3)),
      el("span", { "aria-hidden": "true" }, good ? "✓" : "·"));
  }));
}

function airportList(airports) {
  return el("ul", { class: "airports" }, ...airports.map(airport =>
    el("li", { class: "airport" },
      el("span", { class: "airport-icon", "aria-hidden": "true" }, "✈️"),
      el("div", {},
        el("span", { class: "label-small" }, airport.label),
        el("h3", {}, `${airport.name} (${airport.code})`),
        el("p", {}, `${airport.drive} to ${park.driveTo}`),
        ...(airport.note ? [el("p", {}, airport.note)] : [])))));
}

function mainSection(title, subtitle, content, extraClass = "") {
  return el("section", { class: `panel ${extraClass}` },
    el("h2", {}, title),
    ...(subtitle ? [el("p", { class: "panel-sub" }, subtitle)] : []),
    content);
}

function sideCard(title, ...content) {
  return el("section", { class: "side-card" }, el("h2", {}, title), ...content);
}

function showPark() {
  document.title = `${park.name} National Park | Family guide`;
  document.getElementById("hero").prepend(parkPhoto(park, "hero-img"));
  document.getElementById("park-states").textContent = park.states.join(" · ");
  document.getElementById("park-name").textContent = `${park.name} National Park`;
  document.getElementById("park-summary").textContent = park.summary;
  document.getElementById("photo-credit").append(
    `Photo: ${park.photo.credit} (public domain) · `,
    el("a", { href: park.photo.page }, "Source"));

  box.append(
    el("p", { class: "notice" },
      el("span", { "aria-hidden": "true" }, "💡"),
      el("span", {}, el("strong", {}, "Good to know: "), park.goodToKnow)),
    el("div", { class: "park-layout" },
      el("div", {},
        mainSection("Must sees", "Tap or hover over a rating to see what it means.", placeList(park.mustSees, "note")),
        mainSection("📸 Loved on social media",
          "Hugely popular photo spots, so you don't miss what everyone's talking about.",
          placeList(park.social, "why"), "social")),
      el("aside", { class: "sidebar" },
        sideCard("Best months to visit",
          monthBar(park.bestMonths),
          el("p", {}, el("strong", {}, "Weather: "), park.weatherNote),
          el("p", {}, el("strong", {}, "Crowds: "), park.crowdNote)),
        sideCard("Getting there", airportList(park.airports)),
        sideCard("Check before you go",
          el("p", {}, el("a", { class: "official", href: park.officialUrl }, `Official ${park.name} page →`)),
          el("p", { class: "muted" }, `Last checked: ${park.lastChecked}`)))));
}

if (park) {
  showPark();
} else {
  document.getElementById("park-name").textContent = "Park not found";
  box.append(el("p", { class: "notice" }, "Sorry, we couldn't find that park. ", el("a", { href: "index.html" }, "See all parks.")));
}
