// Close menu at desktop width
matchMedia("(min-width: 1024px)").addEventListener("change", () => {
  document.getElementById("menu").hidePopover();
});
