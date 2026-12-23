const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const EMAIL = "akshayreddy934@gmail.com";
const sayHelloBtn = document.querySelector("#say-hello-btn");
const contactModal = document.querySelector("#contact-modal");
const modalClose = document.querySelector("#modal-close");
const copyEmailBtn = document.querySelector("#copy-email-btn");
const contactForm = document.querySelector("#contact-form");
const subjectInput = document.querySelector("#contact-subject");
const messageInput = document.querySelector("#contact-message");
const mailtoFallback = document.querySelector("#mailto-fallback");

function updateMailtoHref() {
  const params = new URLSearchParams();
  if (subjectInput.value.trim()) params.set("subject", subjectInput.value.trim());
  if (messageInput.value.trim()) params.set("body", messageInput.value.trim());
  const query = params.toString();
  mailtoFallback.href = `mailto:${EMAIL}${query ? `?${query}` : ""}`;
}

function openContactModal() {
  contactModal.hidden = false;
  contactModal.setAttribute("aria-hidden", "false");
  subjectInput.focus();
}

function closeContactModal() {
  contactModal.hidden = true;
  contactModal.setAttribute("aria-hidden", "true");
  sayHelloBtn.focus();
}

sayHelloBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openContactModal();
});

modalClose.addEventListener("click", closeContactModal);

contactModal.addEventListener("click", (e) => {
  if (e.target === contactModal) closeContactModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !contactModal.hidden) closeContactModal();
});

subjectInput.addEventListener("input", updateMailtoHref);
messageInput.addEventListener("input", updateMailtoHref);

copyEmailBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyEmailBtn.textContent = "Copied!";
    setTimeout(() => { copyEmailBtn.textContent = "Copy email"; }, 2000);
  } catch {
    copyEmailBtn.textContent = EMAIL;
  }
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const params = new URLSearchParams({ view: "cm", to: EMAIL });
  if (subjectInput.value.trim()) params.set("su", subjectInput.value.trim());
  if (messageInput.value.trim()) params.set("body", messageInput.value.trim());
  window.open(`https://mail.google.com/mail/?${params.toString()}`, "_blank", "noopener,noreferrer");
});
