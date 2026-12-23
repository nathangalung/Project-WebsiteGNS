const KEY = "cookie-choice";
const banner = document.getElementById("consent");

function loadAnalytics() {
  const id = banner.dataset.analyticsId;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id);
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

// Storage may be blocked
function readChoice() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function saveChoice(choice) {
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
}

const choice = readChoice();
if (choice === "accepted") loadAnalytics();
banner.hidden = Boolean(choice);

banner.addEventListener("click", ({ target }) => {
  if (!(target instanceof HTMLButtonElement)) return;
  saveChoice(target.value);
  banner.hidden = true;
  if (target.value === "accepted") loadAnalytics();
});
