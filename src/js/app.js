import icon from "./goblin.png";

function createHTMLElement(selector) {
  const contener = document.querySelector(selector);
  for (let i = 1; i <= 16; i++) {
    let circle = document.createElement("div");
    circle.classList = "circle";
    contener.appendChild(circle);
  }
}

function removeElement(elements) {
  for (let element of elements) {
    if (element.hasChildNodes()) {
      const child_element = document.querySelector("img");

      element.removeChild(child_element);
    }
  }
}

function createGoblin() {
  const circles = document.querySelectorAll(".circle");
  let newindex = circles[Math.floor(Math.random() * circles.length)];

  let index = null;
  do {
    removeElement(circles);
    let newindex = circles[Math.floor(Math.random() * circles.length)];
    const goblin = new Image();
    goblin.src = icon;
    newindex.append(goblin);
    index = newindex;
  } while (index !== newindex);
}

document.addEventListener("DOMContentLoaded", () => {
  createHTMLElement(".game-container");

  setInterval(createGoblin, 1000);
});
