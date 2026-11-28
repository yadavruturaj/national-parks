// Small helpers shared by the pages.

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

const LEVELS = {
  easy: { icon: "🟢", label: "Easy", meaning: "Strollers or short flat paths" },
  moderate: { icon: "🟡", label: "Moderate", meaning: "Fine for kids aged 6 and up" },
  hard: { icon: "🔴", label: "Hard", meaning: "Teens and adults only" }
};

// Makes a new HTML element. Text is added safely, never as raw HTML.
function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}

// "June, July, August"
function monthList(numbers) {
  return numbers.map(n => MONTHS[n - 1].slice(0, 3)).join(", ");
}

// A park photo that shows a friendly placeholder if the image cannot load.
function parkPhoto(park) {
  const img = el("img", { src: park.photo.src, alt: park.photo.alt, loading: "lazy" });
  img.addEventListener("error", () => {
    img.replaceWith(el("div", { class: "no-photo", role: "img", "aria-label": park.photo.alt },
      "🏞️ Photo not available"));
  });
  return img;
}

function showLegend() {
  const list = document.getElementById("legend");
  for (const level of Object.values(LEVELS)) {
    list.append(el("li", {},
      el("strong", {}, `${level.icon} ${level.label}: `), level.meaning));
  }
}
