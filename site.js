var BAND = {
  name: "yourname",
  tagline: "",
  sticker: "new album out now",
  heroPhoto: { label: "Band photo", img: "" },
  latest: { title: "AlbumName", year: "2026", note: "Album Description", img: "", url: "#" },
  news: [
    { date: "18 Dec", title: "New merch is out now", text: "lorem ipsum dolor sit amet." },
    { date: "2 Dec", title: "Winter session recorded", text: "lorem ipsum dolor sit amet." },
    { date: "20 Nov", title: "Spring tour announced", text: "lorem ipsum dolor sit amet." }
  ],
  albums: [
    { title: "Album", year: "2026", img: "", url: "https://pastel-bunni.github.io" },
    { title: "Album", year: "2025", img: "", url: "https://pastel-bunni.github.io" },
    { title: "Album", year: "2024", img: "", url: "https://pastel-bunni.github.io" }
  ],
  shows: [
    { day: "day", month: "month", year: "year", venue: "venue", city: "city", url: "https://pastel-bunni.github.io" },
    { day: "day", month: "month", year: "year", venue: "venue", city: "city", url: "https://pastel-bunni.github.io" },
    { day: "day", month: "month", year: "year", venue: "venue", city: "city", sold: true },
    { day: "day", month: "month", year: "year", venue: "venue", city: "city", url: "https://pastel-bunni.github.io" }
  ],
  about: "yourname started when four friends kept turning up to the same open mic night and decided to bring their own chairs. We write slow, warm songs with two guitars, a cello and plenty of harmonies, and we play best in small rooms where everyone can hear the tea cups.",
  bandPhoto: { label: "Band photo", img: "" },
  members: [
    { name: "Steve1", role: "instrument", img: "" },
    { name: "Steve2", role: "instrument", img: "" },
    { name: "Steve3", role: "instrument", img: "" },
    { name: "Steve4", role: "instrument", img: "" }
  ],
  copy: "yourband ~ portfolio entry 4 me :3",
  socials: [
    { name: "Instagram", url: "https://pastel-bunni.github.io" }, { name: "Spotify", url: "https://pastel-bunni.github.io" }, { name: "Bandcamp", url: "https://pastel-bunni.github.io" },
    { name: "YouTube", url: "https://pastel-bunni.github.io" }, { name: "TikTok", url: "https://pastel-bunni.github.io" }
  ]
};

(function () {
  function $(id) { return document.getElementById(id); }
  function set(id, fn) { var el = $(id); if (el) fn(el); }
  function esc(s) { var d = document.createElement("div"); d.textContent = String(s); return d.innerHTML.replace(/"/g, "&quot;"); }
  var PAL = [["#7FA58A", "#355B46"], ["#E0B34F", "#A9741F"], ["#D9A5A0", "#A5605A"], ["#8FB0AB", "#4F7872"], ["#B4A0C4", "#7A6590"]];
  function art(o, i, cls, label) {
    if (o.img) return '<img class="art ' + cls + '" src="' + esc(o.img) + '" alt="' + esc(label) + '">';
    var p = PAL[i % PAL.length];
    return '<div class="art hand ' + cls + '" style="background:linear-gradient(145deg,' + p[0] + ',' + p[1] + ')" role="img" aria-label="' + esc(label) + ' placeholder">' + esc(label) + '</div>';
  }

  var page = document.body.getAttribute("data-page");
  document.title = (page ? page + " \u2013 " : "") + BAND.name;

  function fitName(el) {
    el.style.fontSize = "";
    var fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth && fs > 20) { fs -= 2; el.style.fontSize = fs + "px"; }
  }
  set("band", function (el) {
    el.textContent = BAND.name;
    fitName(el);
    if (document.fonts) document.fonts.ready.then(function () { fitName(el); });
    window.addEventListener("resize", function () { fitName(el); });
  });
  set("tagline", function (el) { el.textContent = BAND.tagline; });
  set("sticker", function (el) { el.textContent = BAND.sticker; });
  set("heroPhoto", function (el) { el.innerHTML = art(BAND.heroPhoto, 0, "tall", BAND.heroPhoto.label); });
  set("bandPhoto", function (el) { el.innerHTML = art(BAND.bandPhoto, 3, "wide", BAND.bandPhoto.label); });
  set("aboutText", function (el) { el.textContent = BAND.about; });
  set("copy", function (el) { el.textContent = "\u00A9 " + new Date().getFullYear() + " " + BAND.copy; });

  set("latestBox", function (el) {
    var L = BAND.latest;
    el.innerHTML = '<figure class="polaroid" style="margin:0;transform:rotate(-2deg)">' + art(L, 1, "", "Album cover") + '</figure>' +
      '<div><h3>' + esc(L.title) + '</h3><p>' + esc(L.year) + '. ' + esc(L.note) + '</p><a class="btn" href="' + esc(L.url) + '">Listen</a></div>';
  });

  set("news-list", function (el) {
    el.innerHTML = BAND.news.map(function (n) {
      return '<article class="note tape"><time class="hand">' + esc(n.date) + '</time><b>' + esc(n.title) + '</b>' + esc(n.text) + '</article>';
    }).join("");
  });

  set("records", function (el) {
    el.innerHTML = BAND.albums.map(function (a, i) {
      var t = '<figure class="polaroid rec" style="margin:0">' + art(a, i, "", "Album cover") + '<figcaption class="cap"><b>' + esc(a.title) + '</b><span>' + esc(a.year) + '</span></figcaption></figure>';
      return a.url ? '<a href="' + esc(a.url) + '" style="text-decoration:none" aria-label="Listen to ' + esc(a.title) + '">' + t + '</a>' : t;
    }).join("");
  });

  set("dates", function (el) {
    el.innerHTML = BAND.shows.map(function (s) {
      var end = s.sold ? '<span class="sold">Sold out</span>' : '<a class="tix" href="' + esc(s.url) + '">Get tickets</a>';
      return '<li class="ticket"><div class="day">' + esc(s.day) + ' ' + esc(s.month) + '<small>' + esc(s.year) + '</small></div>' +
        '<div class="where"><b>' + esc(s.venue) + '</b><span>' + esc(s.city) + '</span></div>' + end + '</li>';
    }).join("");
  });

  set("members", function (el) {
    el.innerHTML = BAND.members.map(function (m, i) {
      return '<li class="polaroid member">' + art(m, i + 1, "tall", "Photo") + '<div class="cap"><b>' + esc(m.name) + '</b><span>' + esc(m.role) + '</span></div></li>';
    }).join("");
  });

  set("socials", function (el) {
    el.innerHTML = BAND.socials.map(function (s) {
      return '<li><a href="' + esc(s.url) + '"><i>' + esc(s.name.charAt(0)) + '</i><span>' + esc(s.name) + '</span></a></li>';
    }).join("");
  });

  set("form", function (el) {
    el.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = $("ok"); ok.textContent = "You just made the list!"; ok.hidden = false; el.reset();
    });
  });
})();
