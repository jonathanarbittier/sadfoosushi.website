const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const inquiryLink = document.querySelector(".inquiry-link");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}

function buildBookingMailto() {
  if (!inquiryLink) return;

  const eventType = document.querySelector("#event-type")?.value.trim();
  const guestCount = document.querySelector("#guest-count")?.value.trim();
  const eventDate = document.querySelector("#event-date")?.value.trim();
  const eventMessage = document.querySelector("#event-message")?.value.trim();

  const lines = [
    "Hi Sad Foo Sushi,",
    "",
    "I would like to ask about a booking.",
    "",
    `Event type: ${eventType || ""}`,
    `Guest count: ${guestCount || ""}`,
    `Date: ${eventDate || ""}`,
    "",
    `Message: ${eventMessage || ""}`,
  ];

  const subject = encodeURIComponent("Sad Foo Sushi booking inquiry");
  const body = encodeURIComponent(lines.join("\n"));
  inquiryLink.href = `mailto:sushisender@gmail.com?subject=${subject}&body=${body}`;
}

if (inquiryLink) {
  document.querySelectorAll(".booking-card input, .booking-card textarea").forEach((field) => {
    field.addEventListener("input", buildBookingMailto);
  });
  buildBookingMailto();
}
