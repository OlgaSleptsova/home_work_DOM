import icon from './goblin.png';


document.addEventListener('DOMContentLoaded',()=>{function createGoblin (){
    const p = document.querySelectorAll('.circle')
  
  for (let t of p){
  if (t.hasChildNodes()) {

   const s = document.querySelector('img')

   t.removeChild(s)

  
} }

  
  var word = p[Math.floor(Math.random() * p.length)]
  


  let f = document.createElement('img')
  const myIcon = new Image();
  myIcon.src = icon
  

  word.append(myIcon)
}

setInterval(createGoblin,1000)})
