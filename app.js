const $ = (selector) => document.querySelector(selector);
$("#year").textContent = new Date().getFullYear();

const nav = $("#mainNav");
$("#menuToggle").addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
}));

const interestDialog = $("#interestDialog");
const accountDialog = $("#accountDialog");
function openInterest(tier) {
  if (tier) $("#tier").value = tier === "The Club Member"
    ? "The Club Member — £49/month (proposed)"
    : "The Performance Member — £99/month (proposed)";
  interestDialog.showModal();
}
document.querySelectorAll(".join-button").forEach(button =>
  button.addEventListener("click", () => openInterest(button.dataset.tier))
);
$("#registerBottom").addEventListener("click", () => openInterest());
$("#accountNav").addEventListener("click", () => accountDialog.showModal());
$("#accountInterest").addEventListener("click", () => {
  accountDialog.close();
  openInterest();
});
$("#interestForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("DRIVE & GOLF founding membership enquiry");
  const body = encodeURIComponent(
    `Hello,\n\nI'd like to register my interest in DRIVE & GOLF.\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nMembership: ${data.get("tier")}\nAdditional notes: ${data.get("notes") || "None"}\n\nPlease send me more information about the proposed membership.`
  );
  window.location.href = `mailto:info@jfdetailing.co.uk?subject=${subject}&body=${body}`;
  interestDialog.close();
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});

// Install prompt: browsers that support PWA installation will expose it.
let installPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  const button = document.createElement("button");
  button.className = "button button-gold";
  button.textContent = "Install app";
  button.addEventListener("click", async () => {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    button.remove();
  });
  $(".hero-actions").append(button);
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(console.error));
}
