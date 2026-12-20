/* =========================================================
   Settings: change the WhatsApp number here too
   (country code + number, no + or spaces, e.g. 919876543210)
   ========================================================= */
var WHATSAPP_NUMBER = "918608939604";

(function () {
  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Current year in footer
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Track Call and WhatsApp clicks (works once Google Analytics is added)
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track]");
    if (!el) return;
    var type = el.getAttribute("data-track"); // "call" or "whatsapp"
    var where = el.getAttribute("data-track-location") || "unknown";
    if (typeof window.gtag === "function") {
      window.gtag("event", type === "call" ? "click_call" : "click_whatsapp", {
        event_category: "lead",
        event_label: where
      });
    }
  });

  // Purifier colour / photo switcher
  document.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip[data-img]");
    if (!chip) return;
    var card = chip.closest(".product");
    var img = card.querySelector(".product-img img");
    img.src = chip.getAttribute("data-img");
    img.alt = chip.getAttribute("data-alt");
    card.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", c === chip ? "true" : "false"); });
  });

  // Enquiry form -> opens WhatsApp with the details filled in
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var area = form.area.value.trim();
      var need = form.need.value;
      var err = form.querySelector(".form-error");
      var phoneOk = /^[0-9+ ]{10,15}$/.test(phone);
      if (!name || !area || !need || !phoneOk) {
        err.hidden = false;
        return;
      }
      err.hidden = true;
      var msg = "Hi, I'd like to book an RO service.\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Area: " + area + "\n" +
        "Requirement: " + need;
      if (typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", { event_category: "lead", event_label: need });
      }
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
      var box = form.querySelector(".form-done");
      var link = box.querySelector("a");
      link.href = url;
      box.querySelector(".form-preview").textContent = msg;
      box.hidden = false;
      link.focus();
    });
  }
})();
