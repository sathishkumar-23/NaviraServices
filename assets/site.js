const NAVIRA_WHATSAPP = "919943540601";

document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-controls", "navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
      menuBtn.focus();
    }
  });
}

const SERVICE_LABELS = {
  "business-audit": "Business Audit",
  "sales-audit": "Sales Audit",
  "business-development-management": "Business Development Management",
  "social-media-management": "Social Media Management",
  "google-business-profile-management": "Google Business Profile Management",
  "google-ads-management": "Google Ads Management",
  "meta-ads-management": "Meta Ads Management",
  "seo-online-visibility": "SEO & Online Visibility",
  "influencer-marketing-management": "Influencer Marketing Management",
  "traditional-marketing-local-promotions": "Traditional Marketing & Local Promotions",
  "branding-promotional-activities": "Branding & Promotional Activities",
  "ecommerce-product-listing-management": "E-commerce Product Listing & Management"
};

const params = new URLSearchParams(location.search);
const wantedService = SERVICE_LABELS[params.get("service")];
if (wantedService) {
  document.querySelectorAll('select[name="service"]').forEach((sel) => {
    sel.value = wantedService;
  });
}
const wantedPackage = (params.get("package") || "").toLowerCase();
if (wantedPackage) {
  document.querySelectorAll('select[name="package"]').forEach((sel) => {
    Array.from(sel.options).forEach((option) => {
      if (option.value.toLowerCase().indexOf(wantedPackage) !== -1) sel.value = option.value;
    });
  });
}

document.querySelectorAll(".enquiry-form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const rows = [
      ["Name", d.get("name")],
      ["Business", d.get("business")],
      ["Mobile", d.get("phone")],
      ["City", d.get("city")],
      ["Service", d.get("service")],
      ["Package", d.get("package")],
      ["Contact time", d.get("time")],
      ["Requirement", d.get("message")]
    ];
    const message = "Hello Navira Services, I would like to enquire.\n" +
      rows.map(([k, v]) => k + ": " + (v || "Not provided")).join("\n");
    window.open("https://wa.me/" + NAVIRA_WHATSAPP + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  });
});

const tabs = document.querySelectorAll("[data-tab]");
if (tabs.length) {
  tabs.forEach((b) => b.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll(".admin-panel").forEach((p) => { p.hidden = true; });
    const panel = document.getElementById("panel-" + b.dataset.tab);
    if (panel) panel.hidden = false;
  }));
  const key = "naviraReviewDrafts";
  const getReviews = () => JSON.parse(localStorage.getItem(key) || "[]");
  const escapeHtml = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const render = () => {
    const box = document.getElementById("reviewList");
    if (!box) return;
    const reviews = getReviews();
    box.innerHTML = reviews.map((r) => "<p><b>" + escapeHtml(r.name) + "</b> · " + escapeHtml(r.business) + "<br>" + escapeHtml(r.text) + "</p>").join("") || "<p>No local drafts saved.</p>";
  };
  const save = document.getElementById("saveReview");
  if (save) {
    save.addEventListener("click", () => {
      const r = {
        name: document.getElementById("reviewName").value.trim(),
        business: document.getElementById("reviewBusiness").value.trim(),
        text: document.getElementById("reviewText").value.trim()
      };
      const status = document.getElementById("reviewStatus");
      if (!r.name || !r.text) {
        status.textContent = "Please add a client name and approved testimonial.";
        return;
      }
      const all = getReviews();
      all.push(r);
      localStorage.setItem(key, JSON.stringify(all));
      status.textContent = "Draft saved in this browser only. Add it to the live site manually after client approval.";
      document.getElementById("reviewName").value = "";
      document.getElementById("reviewBusiness").value = "";
      document.getElementById("reviewText").value = "";
      render();
    });
  }
  const exp = document.getElementById("exportReviews");
  if (exp) {
    exp.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(getReviews(), null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "navira-testimonial-drafts.json";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }
  render();
}
