const portrait = document.getElementById("portrait");
const counter = document.getElementById("counter");
const photos = [
  ["me", "Travis in glasses and a green jacket"],
  ["happyme", "Travis at a bookstore"],
  ["prome", "Travis presenting at UTRGV"]
];
let current = 0;

function slide(direction) {
  current = (current + direction + photos.length) % photos.length;
  const [name, description] = photos[current];
  portrait.src = name + ".webp";
  portrait.alt = description;
  counter.textContent = "0" + (current + 1) + " / 03";
}

// Expand every job when printing, then restore the original view.
const jobs = [...document.querySelectorAll("details")];
let previous = [];
window.onbeforeprint = () => {
  previous = jobs.map(job => job.open);
  jobs.forEach(job => job.open = true);
};
window.onafterprint = () => {
  jobs.forEach((job, index) => job.open = previous[index]);
};
