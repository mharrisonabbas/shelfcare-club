const hamburger = document.querySelector(".hamburger");
const sidebar = document.querySelector(".sidebar");
const faqs = document.querySelectorAll(".faq");

if (hamburger && sidebar) {
  const setMenuState = (isOpen) => {
    hamburger.classList.toggle("active", isOpen);
    sidebar.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  hamburger.addEventListener("click", () => {
    const isOpen = !sidebar.classList.contains("is-open");
    setMenuState(isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuState(false);
    }
  });

  sidebar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });
}

const header = document.querySelector(".header--solid, .header--transparent");
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY) {
    header.classList.add("header--hidden");
  } else {
    header.classList.remove("header--hidden");
  }
  lastScrollY = window.scrollY;
});

/* Accordion functionality for FAQs */
faqs.forEach((faq) => {
  faq.addEventListener("click", () => {
    faq.classList.toggle("active");
  })
});