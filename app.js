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
