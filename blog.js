// Blog Teknologi Hafiz Corporation.
// Tujuan: filter postingan berdasarkan kategori dan pencarian teks.
// Tanpa dependensi, tanpa build.
(function () {
  "use strict";

  var searchInput = document.getElementById("blogSearch");
  var filterButtons = document.querySelectorAll("[data-filter]");
  var posts = Array.prototype.slice.call(document.querySelectorAll("article.post"));
  var emptyNote = document.getElementById("emptyNote");
  var activeFilter = "semua";

  function applyFilters() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var visibleCount = 0;

    posts.forEach(function (post) {
      var category = post.getAttribute("data-category") || "";
      var matchesFilter = activeFilter === "semua" || category === activeFilter;
      var matchesQuery = !query || post.textContent.toLowerCase().indexOf(query) !== -1;
      var visible = matchesFilter && matchesQuery;
      post.hidden = !visible;
      if (visible) { visibleCount += 1; }
    });

    if (emptyNote) { emptyNote.hidden = visibleCount !== 0; }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.getAttribute("data-filter") || "semua";
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      applyFilters();
    });
  });

  if (searchInput) { searchInput.addEventListener("input", applyFilters); }
})();
