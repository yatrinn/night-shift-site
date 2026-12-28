/* Nightshift Berlin. No tracking, no cookies, no third-party requests.
   Everything that changes at launch lives in CONFIG. */

const CONFIG = {
  applyUrl: "https://luma.com/lydkc77r",        // public Luma link; empty keeps the apply buttons closed
  contactEmail: "yanniktr@icloud.com",    // shown on the imprint
  partnerEmail: "",    // partner enquiries; falls back to contactEmail
  postalAddress: "Am Schieferstollen 2<br>57399 Kirchhundem<br>Germany",   // imprint (use <br> between lines)
  responsible: "Yannik Trinn",
};

(function () {
  const $ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* Apply links. A visitor who arrives with ?utm_source=x carries x to Luma,
     where it is stored with the registration. */
  function store(op, val) {
    try {
      if (op === "set") sessionStorage.setItem("ns_src", val);
      else return sessionStorage.getItem("ns_src");
    } catch (e) { return null; }
  }
  const params = new URLSearchParams(location.search);
  if (params.get("utm_source")) store("set", params.get("utm_source"));
  const src = params.get("utm_source") || store("get");

  let href = "";
  if (CONFIG.applyUrl) {
    try {
      const u = new URL(CONFIG.applyUrl);
      u.searchParams.set("utm_source", /^[\w.-]{1,40}$/.test(src || "") ? src : "website");
      href = u.toString();
    } catch (e) { href = CONFIG.applyUrl; }
  }
  $("[data-apply]").forEach((a) => {
    if (href) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener";
      a.hidden = false;
    } else if (a.hasAttribute("data-header")) {
      a.hidden = true;
    } else {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
      a.textContent = "Applications open soon";
    }
  });

  /* Mail and imprint fields */
  const partnerMail = CONFIG.partnerEmail || CONFIG.contactEmail;
  $("[data-mail]").forEach((el) => {
    const m = el.dataset.mail === "partner" ? partnerMail : CONFIG.contactEmail;
    if (m) { el.href = "mailto:" + m; el.hidden = false; if (el.dataset.show) el.textContent = m; }
    else if (el.dataset.show) { el.removeAttribute("href"); el.textContent = "follows before launch"; }
    else el.hidden = true;
  });
  $("[data-address]").forEach((el) => { el.innerHTML = CONFIG.postalAddress || "Postal address follows before launch."; });
  $("[data-responsible]").forEach((el) => { el.textContent = CONFIG.responsible; });
})();
