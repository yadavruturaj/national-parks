// Detail page: shows the park named in the address, for example park.html?id=zion

const id = new URLSearchParams(location.search).get("id");
const park = PARKS.find(p => p.id === id);
const box = document.getElementById("park");

function section(title, ...content) {
  return el("section", { class: "panel" }, el("h2", {}, title), ...content);
}

function ratingBadge(level) {
  return el("span", { class: `badge ${level}` }, `${LEVELS[level].icon} ${LEVELS[level].label}`);
}

// A list of places, each with its kid rating and one line of text.
function placeList(places, textKey) {
  return el("ul", { class: "places" }, ...places.map(place =>
    el("li", {},
      el("h3", {}, place.name),
      ratingBadge(place.level),
      el("p", {}, place[textKey]))));
}

// Twelve boxes, one per month. Good months are green and ticked.
function monthBar(bestMonths) {
  return el("ol", { class: "months" }, ...MONTHS.map((name, index) => {
    const good = bestMonths.includes(index + 1);
    return el("li", { class: good ? "good" : "", "aria-label": `${name}: ${good ? "good time to visit" : "not a top month"}` },
      el("span", {}, name.slice(0, 3)),
      el("span", { "aria-hidden": "true" }, good ? "✓" : "–"));
  }));
}

function airportList(airports) {
  return el("ul", { class: "places" }, ...airports.map(airport =>
    el("li", {},
      el("h3", {}, `${airport.label}: ${airport.name} (${airport.code})`),
      el("p", {}, `Drive to ${park.driveTo}: ${airport.drive}`),
      ...(airport.note ? [el("p", { class: "states" }, airport.note)] : []))));
}

function showPark() {
  document.title = `${park.name} National Park | Family guide`;
  document.getElementById("park-name").textContent = `${park.name} National Park`;
  document.getElementById("park-states").textContent = park.states.join(", ");

  box.append(
    el("figure", { class: "hero" },
      parkPhoto(park),
      el("figcaption", {},
        `Photo: ${park.photo.credit} (public domain). `,
        el("a", { href: park.photo.page }, "Source"))),
    el("p", {}, park.summary),
    el("p", { class: "notice" }, el("strong", {}, "Good to know: "), park.goodToKnow),
    section("Must sees", placeList(park.mustSees, "note")),
    section("📸 Loved on social media",
      el("p", { class: "states" }, "Hugely popular photo spots, so you don't miss what everyone's talking about."),
      placeList(park.social, "why")),
    section("Best months to visit",
      monthBar(park.bestMonths),
      el("p", {}, el("strong", {}, "Weather: "), park.weatherNote),
      el("p", {}, el("strong", {}, "Crowds: "), park.crowdNote)),
    section("Airports", airportList(park.airports)),
    section("Check before you go",
      el("p", {}, el("a", { href: park.officialUrl }, `Official ${park.name} page (National Park Service)`)),
      el("p", { class: "states" }, `Last checked: ${park.lastChecked}`)));
}

showLegend();
if (park) {
  showPark();
} else {
  box.append(el("p", {}, "Sorry, we couldn't find that park. ", el("a", { href: "index.html" }, "See all parks.")));
}
