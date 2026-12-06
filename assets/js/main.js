const CONTACT_CONFIG = {
  whatsappNumber: "",
  email: "contato@mudev.com.br",
};

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenuState(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
}

function closeMenu() {
  setMenuState(false);
}

function buildContactUrl(message) {
  const whatsappNumber = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, "");

  if (whatsappNumber) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  const params = new URLSearchParams({
    subject: "Contato pelo site da Mudev",
    body: message,
  });

  return `mailto:${CONTACT_CONFIG.email}?${params.toString()}`;
}

function initializeMenu() {
  menuToggle.addEventListener("click", () => {
    setMenuState(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });
}

function initializeContacts() {
  document.getElementById("contactLink").href = buildContactUrl(
    "Olá! Gostaria de conversar sobre um projeto com a Mudev.",
  );

  document.querySelectorAll(".plan-contact").forEach((link) => {
    const plan = link.dataset.plan;
    link.href = buildContactUrl(
      `Olá! Tenho interesse no plano ${plan}. Poderiam me enviar mais informações e um orçamento?`,
    );
  });
}

function initializeFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

initializeMenu();
initializeContacts();
initializeFooterYear();