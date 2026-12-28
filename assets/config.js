/* ============================================================
   SITE CONFIG - edit here only (or set phone_display / phone_tel in site_config.py and rebuild).
   PHONE: this site has no tracking number yet.
     - PHONE_DISPLAY: how the number appears on the page, e.g. "(555) 555-0123"
     - PHONE_TEL:     digits for the tel: link, e.g. "+15555550123"
   While either value still contains "PHONE_PLACEHOLDER" (or is empty), all call
   buttons and phone links stay hidden and visitors use the quote form.
   ============================================================ */
window.SITE_CONFIG = {
  PHONE_DISPLAY: "PHONE_PLACEHOLDER",
  PHONE_TEL: "PHONE_PLACEHOLDER"
};

(function () {
  var c = window.SITE_CONFIG || {};
  var ready = c.PHONE_DISPLAY && c.PHONE_TEL &&
    c.PHONE_DISPLAY.indexOf("PHONE_PLACEHOLDER") === -1 &&
    c.PHONE_TEL.indexOf("PHONE_PLACEHOLDER") === -1;
  if (!ready) return;
  var tel = "tel:" + String(c.PHONE_TEL).replace(/[^\d+]/g, "");
  document.querySelectorAll("[data-phone-link]").forEach(function (a) {
    a.setAttribute("href", tel);
    a.hidden = false;
    if (a.classList.contains("btn-call") && a.closest(".nav")) a.textContent = "Call " + c.PHONE_DISPLAY;
  });
  document.querySelectorAll("[data-phone-text]").forEach(function (s) { s.textContent = c.PHONE_DISPLAY; });
  document.querySelectorAll("[data-phone-block]").forEach(function (b) { b.hidden = false; });
})();
