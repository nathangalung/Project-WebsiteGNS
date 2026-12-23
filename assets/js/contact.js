const form = document.getElementById("contact-form");

// Open WhatsApp with prepared message
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = [...form.querySelectorAll("label")]
    .map((label) => `${label.textContent}: ${label.control.value}`)
    .join("\n\n");
  location.href = `${form.action}?text=${encodeURIComponent(text)}`;
});
