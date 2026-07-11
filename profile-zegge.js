/* ============================================================
   profile-zegge.js
   Individual script for Zegge's profile page
   Written and owned by Zegge.
   Features implemented on this page:
     1. Skills section click-to-expand details
     2. Education table sort by Year
     3. Hobbies Read More / Read Less toggle
     4. Image lightbox
     5. Scroll-to-top button
     6. Dark / Light mode toggle
   ============================================================ */

// Skill descriptions
const ZeggeSkillDetails = {
  "programming": "Comfortable troubleshooting and scripting in HTML, CSS, Python and JavaScript.",
  "data analyst": "Enjoys digging into technical data to diagnose issues.",
  "web design": "Keeps pages simple and functional, technician-style.",
  "problem solving": "Methodically isolates and fixes technical problems."
};

// Returns details for a selected skill
function ZeggeGetSkillDetail(skillText) {
  const key = skillText.trim().toLowerCase();
  return ZeggeSkillDetails[key] || `Zegge is developing skills in ${skillText}.`;
}

// Skills click-to-expand
function ZeggeInitSkillsToggle() {
  const skillsList = document.querySelector("main ul");
  if (!skillsList) return;

  const skillItems = skillsList.querySelectorAll(":scope > li");

  skillItems.forEach(function (item) {
    const ownText = Array.from(item.childNodes)
      .filter(node => node.nodeType === Node.TEXT_NODE)
      .map(node => node.textContent.trim())
      .join(" ")
      .trim() || item.firstChild.textContent.trim();

    const details = document.createElement("p");
    details.className = "skill-details hidden";
    details.textContent = ZeggeGetSkillDetail(ownText);
    item.appendChild(details);

    item.addEventListener("click", function (event) {
      if (event.target.closest("ul") && event.target.closest("ul") !== skillsList) return;
      details.classList.toggle("hidden");
    });
  });
}

// Reads the starting year from education table
function ZeggeParseStartYear(yearText) {
  const match = yearText.match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
}

// Education table sorting
function ZeggeInitEducationSort() {
  const table = document.querySelector("main table");
  if (!table) return;

  const sortBtn = document.createElement("button");
  sortBtn.type = "button";
  sortBtn.className = "sort-btn";
  sortBtn.textContent = "Sort by Year ▲";
  table.parentElement.insertBefore(sortBtn, table);

  let ascending = true;

  sortBtn.addEventListener("click", function () {
    const tbody = table.querySelector("tbody");
    const rows = Array.from(tbody.querySelectorAll("tr"));

    rows.sort(function (a, b) {
      const yearA = ZeggeParseStartYear(a.children[2].textContent);
      const yearB = ZeggeParseStartYear(b.children[2].textContent);
      return ascending ? yearA - yearB : yearB - yearA;
    });

    rows.forEach(row => tbody.appendChild(row));

    ascending = !ascending;
    sortBtn.textContent = ascending ? "Sort by Year ▲" : "Sort by Year ▼";
  });
}

// Hobbies Read More / Read Less
function ZeggeInitHobbiesToggle() {
  const hobbiesList = document.querySelector("main ol");
  if (!hobbiesList) return;

  hobbiesList.classList.add("hobbies-collapsed");

  const button = document.createElement("button");
  button.type = "button";
  button.className = "toggle-hobbies-btn";
  button.textContent = "Read More";
  hobbiesList.insertAdjacentElement("afterend", button);

  let expanded = false;

  button.addEventListener("click", function () {
    expanded = !expanded;
    hobbiesList.classList.toggle("hobbies-collapsed", !expanded);
    hobbiesList.classList.toggle("hobbies-expanded", expanded);
    button.textContent = expanded ? "Read Less" : "Read More";
  });
}

// Opens image lightbox
function ZeggeOpenLightbox(src, alt) {
  if (document.querySelector(".lightbox-overlay")) return;

  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";

  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;

  const close = document.createElement("button");
  close.className = "lightbox-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Close image");

  function closeLightbox() {
    overlay.remove();
  }

  close.addEventListener("click", closeLightbox);

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  overlay.append(image, close);
  document.body.appendChild(overlay);
}

// Enables lightbox for images
function ZeggeInitLightbox() {
  const images = Array.from(document.querySelectorAll("main img")).filter(img => !img.closest("a"));

  images.forEach(function (img) {
    img.addEventListener("click", function () {
      ZeggeOpenLightbox(img.src, img.alt);
    });
  });
}

// Scroll-to-top button
function ZeggeInitScrollTopButton() {
  const button = document.createElement("button");
  button.id = "scrollTopBtn";
  button.type = "button";
  button.textContent = "↑";
  button.setAttribute("aria-label", "Scroll to top");

  document.body.appendChild(button);

  window.addEventListener("scroll", function () {
    button.classList.toggle("show", window.scrollY > 200);
  });

  button.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Dark/Light mode
function ZeggeInitDarkModeToggle() {
  const header = document.querySelector("header");
  if (!header) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "mode-toggle-btn";

  const savedMode = localStorage.getItem("Zegge-dark-mode");
  const dark = savedMode === "on";

  document.body.classList.toggle("dark-mode", dark);
  button.textContent = dark ? "☀ Light Mode" : "🌙 Dark Mode";

  header.appendChild(button);

  button.addEventListener("click", function () {
    const enabled = document.body.classList.toggle("dark-mode");
    button.textContent = enabled ? "☀ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("Zegge-dark-mode", enabled ? "on" : "off");
  });
}

// Initialize all features
document.addEventListener("DOMContentLoaded", function () {
  ZeggeInitSkillsToggle();
  ZeggeInitEducationSort();
  ZeggeInitHobbiesToggle();
  ZeggeInitLightbox();
  ZeggeInitScrollTopButton();
  ZeggeInitDarkModeToggle();
});