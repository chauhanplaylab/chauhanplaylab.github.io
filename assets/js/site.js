/* Turns each "Coming soon" label into a store button once a link is set in site-config.js. */
(function () {
  var links = (window.SITE_CONFIG || {}).playLinks || {};
  document.querySelectorAll("[data-play]").forEach(function (el) {
    var url = links[el.getAttribute("data-play")];
    if (!url) return;
    var a = document.createElement("a");
    a.className = "play btn";
    a.href = url;
    a.rel = "noopener";
    a.textContent = "Get it on Google Play";
    el.replaceWith(a);
  });
})();
