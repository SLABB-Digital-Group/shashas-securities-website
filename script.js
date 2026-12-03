let language = "en";
const switcher = document.getElementById("langSwitch");
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next === "en" ? "en" : "xh";
  document.querySelectorAll("[data-en][data-xh]").forEach(el => {
    const value = el.dataset[next === "en" ? "en" : "xh"];
    if (value !== undefined) el.innerHTML = value;
  });
  switcher.textContent = next === "en" ? "isiXhosa" : "English";
}
switcher.addEventListener("click", () => setLanguage(language === "en" ? "xh" : "en"));

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Shashas Securities, I would like to make an enquiry.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Message: ${data.get("message") || "Please contact me."}`
  ].join("\n");
  window.open("https://wa.me/27608679267?text=" + encodeURIComponent(message), "_blank", "noopener");
});
