const generateBtn = document.querySelector(".generate-btn");

generateBtn.addEventListener("click",genratePalette);

function genratePalette() {
    let colors = [];
    for(let i = 0; i<5; i++) {
      colors.push(generateColor());
    }

udpateColor (colors)
}

function generateColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for(let i = 0; i<6;  i++){
        const randomColor = Math.floor(Math.random()*letters.length);
        color += letters[randomColor];
    }
return color;
}


function udpateColor (colors) {
const boxesColor = document.querySelectorAll(".color-box");

boxesColor.forEach((box, index) => {
    const color = box.querySelector(".color");
    const hexValue = box.querySelector(".hexvalue");

   color.style.backgroundColor =colors[index];
   hexValue.textContent =colors[index];
})
}


const paletteColor = document.querySelector(".palette-color");

paletteColor.addEventListener("click", function(e){

   const parentBox = e.target.closest(".color-box");
   const hexValue = parentBox.querySelector(".hexvalue").textContent;

 if (e.target.classList.contains("copy-btn") || e.target.classList.contains("color")) {
    
    navigator.clipboard.writeText(hexValue)
      .then(() => {
        // On déclenche l'animation de succès
        copySucces(e.target); 
      })
      .catch((err) => {
        console.error("Erreur de copie :", err);
      });
  }
})

function copySucces(clickedBtn) {
    
    const parent = clickedBtn.closest(".color-box");
    const icon = parent.querySelector(".copy-btn");

    // 2. On change l'icône (pas l'élément cliqué directement)
    icon.classList.remove("bx-copy");
    icon.classList.add("bx-check");
    icon.style.color = "green";

    setTimeout(() => {
        icon.classList.remove("bx-check");
        icon.classList.add("bx-copy");
        icon.style.color = "";
    }, 2000);
}