(function () {
  "use strict";

  var STORAGE_KEY = "cryptid-woods-trunk-counts";

  // trunk tallies
  function loadCounts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveCounts(counts) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(counts));
    } catch (e) {
      // storage might be blocked, counts still work for this visit
    }
  }

  var counts = loadCounts();
  var totalEl = document.getElementById("trunk-total");

  function renderTotal() {
    var sum = 0;
    Object.keys(counts).forEach(function (k) { sum += counts[k]; });
    totalEl.textContent = sum;
  }

  function setCount(id, value) {
    if (value < 0) value = 0;
    counts[id] = value;
    saveCounts(counts);
    var row = document.querySelector('.trunk[data-id="' + id + '"]');
    if (row) row.querySelector(".count").textContent = value;
    renderTotal();
  }

  document.querySelectorAll(".trunk").forEach(function (row) {
    var id = row.getAttribute("data-id");
    var current = counts[id] || 0;
    row.querySelector(".count").textContent = current;

    row.querySelector(".plus").addEventListener("click", function () {
      setCount(id, (counts[id] || 0) + 1);
    });
    row.querySelector(".minus").addEventListener("click", function () {
      setCount(id, (counts[id] || 0) - 1);
    });
  });

  var resetBtn = document.getElementById("reset-trunks");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (!window.confirm("Clear every trunk count?")) return;
      counts = {};
      saveCounts(counts);
      document.querySelectorAll(".trunk .count").forEach(function (el) {
        el.textContent = "0";
      });
      renderTotal();
    });
  }

  renderTotal();

  // pine shadow pools
  var pools = {
    a: {
      title: "Pool A: under the first gate pine",
      text: "Dark by 4 pm. It is the first place the shade shows up and the last place it leaves. I stood in it for one full minute and my tail went cold."
    },
    b: {
      title: "Pool B: between trunks 2 and 3",
      text: "Small, round, and very polite about it. It moved about a hand's width while I was writing this. I checked the sun twice."
    },
    c: {
      title: "Pool C: the deep one by the trestle",
      text: "The darkest of the four. It sits right under the crowns from sighting #21. Nothing in it reflects, not even the tin of cashews I dropped. Try not to stand in it for long."
    },
    d: {
      title: "Pool D: the small one by the bench",
      text: "Shallow, almost friendly. It is the only pool that seems to shrink when someone is watching. Bring a sand dollar for the bench and say hello."
    }
  };

  var titleEl = document.getElementById("pool-title");
  var textEl = document.getElementById("pool-text");

  function selectPool(key) {
    var info = pools[key];
    if (!info) return;
    titleEl.textContent = info.title;
    textEl.textContent = info.text;

    document.querySelectorAll(".pool").forEach(function (g) {
      g.classList.toggle("active", g.getAttribute("data-pool") === key);
    });
    document.querySelectorAll(".pool-pick").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-pool") === key);
    });
  }

  document.querySelectorAll(".pool").forEach(function (g) {
    var key = g.getAttribute("data-pool");
    g.addEventListener("click", function () { selectPool(key); });
    g.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectPool(key);
      }
    });
  });

  document.querySelectorAll(".pool-pick").forEach(function (b) {
    b.addEventListener("click", function () {
      selectPool(b.getAttribute("data-pool"));
    });
  });
})();
