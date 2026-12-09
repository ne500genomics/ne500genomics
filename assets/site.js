// Film sources: files in the films/ folder of this site.
var FILMS = {
  "hidden-decline": "films/hidden-decline.mp4?v=075b",
  "hidden-harm": "films/hidden-harm.mp4?v=075b",
  "divided": "films/divided.mp4?v=075b",
  "reconnected": "films/reconnected.mp4?v=075b",
  "genetic-rescue": "films/genetic-rescue.mp4?v=075b",
  "think-before-you-move": "films/think-before-you-move.mp4?v=075b",
  "starting-again": "films/starting-again.mp4?v=075b",
  "sample-to-report": "films/sample-to-report.mp4?v=075b"
};

document.addEventListener("DOMContentLoaded", function () {
  // Open links to other websites in a new tab, keeping this site open.
  document.querySelectorAll('a[href^="http"]').forEach(function (a) {
    if (a.hostname && a.hostname !== location.hostname) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  });
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  document.querySelectorAll("[data-film]").forEach(function (el) {
    var src = FILMS[el.getAttribute("data-film")];
    var title = el.getAttribute("data-title") || "Explainer film";
    if (src) {
      var v = document.createElement("video");
      v.controls = true;
      v.preload = "metadata";
      v.playsInline = true;
      v.src = src;
      v.poster = src.replace("films/", "films/posters/").replace(".mp4?v=075b", ".jpg?v=075b");
      v.setAttribute("aria-label", title);
      el.replaceWith(v);
    } else {
      el.textContent = title + " (film coming soon)";
    }
  });
});
