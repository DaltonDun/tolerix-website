// Where quote requests are sent. Change this to your real email address.
const QUOTE_EMAIL = "sales@tolerixmfg.com";

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Fade sections in as they scroll into view
const revealTargets = document.querySelectorAll(
  ".card, .steps li, .industry, .why-list li, .section-head, .quote-form"
);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}

// Quote form: validate, then open the visitor's email app with the details filled in.
// (A static site has no server; swap this for a form service like Formspree later if you want.)
const form = document.getElementById("quote-form");
const note = document.getElementById("form-note");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach((field) => {
    const bad =
      !field.value.trim() ||
      (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
    field.classList.toggle("invalid", bad);
    if (bad) ok = false;
  });

  if (!ok) {
    note.textContent = "Please fill in your name, a valid email and project details.";
    note.className = "form-note error";
    return;
  }

  const d = Object.fromEntries(new FormData(form));
  const subject = `Quote request: ${d.service}${d.company ? " - " + d.company : ""}`;
  const body = [
    `Name: ${d.name}`,
    `Company: ${d.company || "-"}`,
    `Email: ${d.email}`,
    `Phone: ${d.phone || "-"}`,
    `Service: ${d.service}`,
    `Quantity: ${d.quantity || "-"}`,
    "",
    "Project details:",
    d.details,
  ].join("\n");

  window.location.href =
    `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  note.textContent = "Thanks! Your email app should open with your request ready to send.";
  note.className = "form-note ok";
});
