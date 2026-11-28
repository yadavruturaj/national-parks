// Small helpers shared by the pages.

const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// Kid ratings. "meaning" is the help text shown when someone hovers over or taps a rating.
const LEVELS = {
  easy: { label: "Easy", meaning: "Strollers or short flat paths" },
  moderate: { label: "Moderate", meaning: "Fine for kids aged 6 and up" },
  hard: { label: "Hard", meaning: "Teens and adults only" }
};

// Makes a new HTML element. Text is added safely, never as raw HTML.
function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}

// "Jun, Jul, Aug"
function monthList(numbers) {
  return numbers.map(n => MONTHS[n - 1].slice(0, 3)).join(", ");
}

// A park photo that shows a friendly placeholder if the image cannot load.
function parkPhoto(park, className = "") {
  const img = el("img", { src: park.photo.src, alt: park.photo.alt, class: className });
  // Optional: which part of the photo to keep in view when it's cropped, for example "15% center".
  if (park.photo.position) img.style.objectPosition = park.photo.position;
  img.addEventListener("error", () => {
    img.replaceWith(el("div", { class: `no-photo ${className}`, role: "img", "aria-label": park.photo.alt },
      "🏞️ Photo not available"));
  });
  return img;
}
