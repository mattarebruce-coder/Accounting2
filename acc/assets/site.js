const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-menu-toggle]");

if (header && toggle) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector("[data-contact-form]");
const submitButton = document.querySelector("[data-submit-button]");

if (contactForm && submitButton) {
  contactForm.addEventListener("submit", () => {
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
  });
}
