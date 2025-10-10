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
  removeElement(circles);
  const circle = circles[Math.floor(Math.random() * circles.length)];
  let index = "";
  do {
    const goblin = new Image();
    goblin.src = icon;
    circle.append(goblin);
    index = circle;
  } while (index != circle);
}

document.addEventListener("DOMContentLoaded", () => {
  createHTMLElement(".game-container");

  setInterval(createGoblin, 1000);
});
