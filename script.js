const figmaBtn = document.getElementById("figma-btn");

if (figmaBtn) {
  figmaBtn.addEventListener("click", () => {
    window.open("https://www.figma.com/proto/fecWVQ3bDzJGhgsbfQg6OK/PerillaL-AcneCare--Mobile-app?node-id=9-7&t=bjiAaIViuEgoG1LN-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=9%3A7", "_blank");
  });
}
// Click any image to zoom in
const popup = document.createElement("div");
popup.className = "popup";
popup.innerHTML = `<img alt="Zoomed image">`;
document.body.appendChild(popup);

document.querySelectorAll("section img").forEach((img) => {
  img.addEventListener("click", () => {
    popup.querySelector("img").src = img.src;
    popup.classList.add("show");
  });
});

popup.addEventListener("click", () => popup.classList.remove("show"));

// Fade on scroll
const showSections = () => {
  document.querySelectorAll("section").forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50 && rect.bottom > 50) {
      sec.classList.add("show");
    } else {
      sec.classList.remove("show");
    }
  });
};

window.addEventListener("scroll", showSections);
showSections();