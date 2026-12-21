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

// Quote form: validate, then send the request straight from the page through Web3Forms
// (https://web3forms.com), which emails it to QUOTE_EMAIL. Paste your free access key below.
// While the key is empty, the form falls back to opening the visitor's email app.
const WEB3FORMS_KEY = "955340a5-e5ef-445a-b44c-8bd34d700921";

const form = document.getElementById("quote-form");
const note = document.getElementById("form-note");
const sendBtn = document.getElementById("send-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (form.botcheck && form.botcheck.checked) return; // spam bot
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

  if (!WEB3FORMS_KEY) {
    window.location.href =
      `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Thanks! Your email app should open with your request ready to send.";
    note.className = "form-note ok";
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending…";
  note.textContent = "";
  note.className = "form-note";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: "Tolerix website",
        replyto: d.email,
        Name: d.name,
        Company: d.company || "-",
        Email: d.email,
        Phone: d.phone || "-",
        Service: d.service,
        Quantity: d.quantity || "-",
        "Project details": d.details,
      }),
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok || !result.success) throw new Error(result.message || "Send failed");

    const success = document.createElement("div");
    success.className = "form-success";
    success.setAttribute("role", "status");
    success.innerHTML =
      '<div class="tick" aria-hidden="true">✓</div><h3>Request sent</h3><p></p>';
    success.querySelector("p").textContent =
      `Thanks, ${d.name}. We've received your request and will reply to ${d.email}, usually within one business day.`;
    form.replaceChildren(success);
    form.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (err) {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send Request";
    note.className = "form-note error";
    note.textContent = "";
    note.append(
      "Sorry, your request couldn't be sent. Please try again, or email us at ",
      Object.assign(document.createElement("a"), { href: `mailto:${QUOTE_EMAIL}`, textContent: QUOTE_EMAIL }),
      "."
    );
  }
});
