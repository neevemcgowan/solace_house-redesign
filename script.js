// Fade the three icons once when the process section comes into view.
const processSection = document.querySelector("#expect");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        processSection.classList.add("is-animating");
        observer.disconnect();
      }
    },
    { threshold: 0.2 }
  );

  observer.observe(processSection.querySelector(".steps"));
}

// These buttons demonstrate the intended contact flow without collecting data.
const contactButtons = document.querySelectorAll(".contact-button");
const contactResult = document.querySelector("#contact-result");

const messages = {
  "New York":
    "In the proposed live design, this would show the New York contact options.",
  "New Jersey":
    "In the proposed live design, this would show the New Jersey contact options.",
  Callback:
    "In the proposed live design, this would open a callback request form. No information is collected here.",
};

contactButtons.forEach((button) => {
  button.addEventListener("click", () => {
    contactResult.textContent = messages[button.dataset.option];
    contactResult.hidden = false;
  });
});

// Open one navigation dropdown at a time.
const navigationMenus = document.querySelectorAll(".nav-dropdown");
const navigationNotice = document.querySelector("#nav-notice");

navigationMenus.forEach((menu) => {
  menu.querySelector("summary").addEventListener("click", () => {
    navigationMenus.forEach((other) => {
      if (other !== menu) other.open = false;
    });
  });
});

// Close dropdowns when clicking outside or pressing Escape.
document.addEventListener("click", (event) => {
  navigationMenus.forEach((menu) => {
    if (!menu.contains(event.target)) menu.open = false;
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  navigationMenus.forEach((menu) => {
    if (menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
});

// Unimplemented destinations remain inactive without showing a notice.
document.querySelectorAll("[data-page]").forEach((button) => {
  button.disabled = true;
});
 
// Individual Counseling is this prototype's Get Help for Yourself page.
document.querySelectorAll("[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.section);
    if (!target) return;
    navigationNotice.hidden = true;
    navigationNotice.textContent = "";
    const menu = button.closest(".nav-dropdown");
    if (menu) menu.open = false;
    location.hash = target.id;
    target.scrollIntoView({ block: "start" });
  });
});
