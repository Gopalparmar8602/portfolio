const $ = (s) => document.querySelector(s);
const marks = {
  React: [
    '<circle r="2.4" fill="currentColor"/>',
    ...[0, 60, 120].map(
      (a) => '<ellipse rx="14" ry="5.3" transform="rotate(' + a + ')"/>',
    ),
  ].join(""),
  "Node.js": '<path d="M0-14 12-7V7L0 14-12 7V-7Z M-5 6V-6L5 6V-6"/>',
  "Express.js":
    '<path d="M-14 0H-2C-2-10-14-9-14 0S-4 8-3 5M1-7 13 7M1 7 13-7"/>',
  MongoDB:
    '<path fill="currentColor" d="M0-14 Q-13 2 0 11 Q12 3 0-14"/><path d="M0 10V15"/>',
  JavaScript:
    '<rect x="-13" y="-13" width="26" height="26" rx="3"/><text x="-10" y="9" stroke="none" fill="currentColor" font-size="16" font-family="Arial" font-weight="bold">JS</text>',
  Postman: '<circle r="13"/><path d="M-8 8 3-6Q10-11 6-3Z M-8 8 -4 8"/>',
};
for (const [name, shape] of Object.entries(marks))
  $(".stack").insertAdjacentHTML(
    "beforeend",
    '<div><svg aria-hidden="true" viewBox="-16 -16 32 32" fill="none" stroke="currentColor" stroke-width="1.75">' +
      shape +
      "</svg>" +
      name +
      "</div>",
  );
let past = false;
function chart() {
  const data = past
    ? [1500, 3200, 1800, 4500, 2200, 3000, 2500]
    : [2100, 3800, 2400, 4300, 2800, 5000, 4400];
  if (!$(".chart").children.length) $(".chart").innerHTML = "<i></i>".repeat(7);
  data.forEach((v, i) => ($(".chart").children[i].style.height = v / 50 + "%"));
  $("#total").textContent =
    "₹" + data.reduce((a, b) => a + b).toLocaleString("en-IN");
  $("#period").textContent = past ? "Last week" : "This week";
  $("#switch").textContent = past ? "Show this week" : "Show last week";
}
chart();
$("#switch").onclick = () => {
  past = !past;
  chart();
};
$(".tasks").onchange = () =>
  ($("progress").value = document.querySelectorAll(
    ".tasks input:checked",
  ).length);
let observer = new IntersectionObserver(
  (list) =>
    list.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("reveal");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document
  .querySelectorAll("article,.entry")
  .forEach((el) => observer.observe(el));
