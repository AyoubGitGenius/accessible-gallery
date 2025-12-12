// script.js

function setupGallery() {
  console.log("Accessible gallery page loaded.");

  const items = document.querySelectorAll(".photo-item");

  items.forEach((item, index) => {
    // Make each figure focusable by keyboard
    item.setAttribute("tabindex", "0");

    function addHighlight() {
      item.classList.add("highlighted");
    }

    function removeHighlight() {
      item.classList.remove("highlighted");
    }

    // Mouse events
    item.addEventListener("mouseover", addHighlight);
    item.addEventListener("mouseleave", removeHighlight);

    // Keyboard focus events
    item.addEventListener("focus", addHighlight);
    item.addEventListener("blur", removeHighlight);
  });
}

// onload listener that calls setupGallery
window.addEventListener("load", setupGallery);
