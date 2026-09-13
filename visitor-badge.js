(function () {
  "use strict";

  const badge = document.getElementById("visitor-badge");
  const label = document.getElementById("visitor-stats-label");
  const notice = document.getElementById("visitor-count-notice");
  if (!badge || !label || !notice) return;

  const url = new URL(window.location.href);
  const preference = url.searchParams.get("exclude_visits");
  const storageKey = "zheng977.excludeVisits";
  const isLiveSite = url.protocol === "https:" && url.hostname === "zheng977.github.io";
  let excluded = preference === "1";
  let preferenceSaved = false;

  try {
    if (preference === "1") window.localStorage.setItem(storageKey, "1");
    if (preference === "0") window.localStorage.removeItem(storageKey);
    excluded = excluded || window.localStorage.getItem(storageKey) === "1";
    preferenceSaved = true;
  } catch (_) {
    // The exclusion link still works when browser storage is unavailable.
  }

  if (preferenceSaved && (preference === "1" || preference === "0")) {
    url.searchParams.delete("exclude_visits");
    try {
      window.history.replaceState(null, "", url.href);
    } catch (_) {
      // Keeping the query parameter does not change the counting decision.
    }
  }

  if (!isLiveSite || excluded) {
    notice.hidden = false;
    notice.textContent = !isLiveSite
      ? "Preview visits are not counted."
      : preferenceSaved
        ? "Your visits are excluded in this browser."
        : "This visit is excluded. Bookmark the exclusion link to keep it this way.";
    return;
  }

  badge.onload = function () {
    label.hidden = true;
    badge.hidden = false;
  };
  badge.onerror = function () {
    badge.hidden = true;
    label.hidden = false;
  };
  // Assigning src triggers counting; do this only after all exclusions are checked.
  badge.src = badge.dataset.src;
})();
