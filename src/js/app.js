import icon from "./goblin.png";
//import icon2 from "./molot.png";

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
    const child_element = element.querySelector("img");
    if (child_element) {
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
    newindex.appendChild(goblin);
    index = newindex;
  } while (index !== newindex);
}



function removeGoblin(select,interval){
  const selector=document.querySelector(select)
  let dead = document.getElementById("dead")
  let lost = document.getElementById("lost")
  selector.addEventListener('click',(event) =>{
  if(event.target.tagName == "IMG"){
  dead.textContent =Number(dead.textContent)+1
}
  else{
  lost.textContent =Number(lost.textContent)+1
  }
  
  if (lost.textContent>=5){
  clearInterval(interval),
  alert("Конец игры");
 
  }
  
                })

}



document.addEventListener("DOMContentLoaded", () => {
  
  createHTMLElement(".game-container");
 

  let id =setInterval(createGoblin, 1000);
  
  removeGoblin('.game-container',id);

 

  
  })


 
