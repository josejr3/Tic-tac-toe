function autoResize() {
     let scale=0;
    if(window.innerWidth>768){
         scale = Math.min(
            (window.innerWidth /1.6)/ pantalla.width,
            (window.innerHeight/1.6) / pantalla.height
        );
    }else{
         scale = Math.min(
            window.innerWidth / pantalla.width,
            window.innerHeight / pantalla.height
        );
    }
    pantalla.width = pantalla.height * scale;
    pantalla.height = pantalla.height * scale;
}

function ComprobarGanador() {
    const patronesGnadores = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];
    for (const patron of patronesGnadores) {
        const [a, b, c] = patron.map(i => casillas[i].querySelector("img")?.getAttribute("src"));

        if (a != null && a === b && a === c) {
            patron.forEach(i => {
                casillas[i].querySelector("img").style = "animation: ganador 0.5s linear 0s 5;"
                setTimeout( ()=>{
                        location.reload(true);
                },2900);
            })
            return patron
        };
    }
    return null;
}

document.querySelectorAll("img").forEach(img => {
    img.addEventListener("dragstart", e => e.preventDefault());
});

const pantalla = document.getElementById("pantalla");
pantalla.width = 200;
pantalla.height = 200;
//pantalla.style.border = "2px solid";
pantalla.src = "img/ahora2_preview_rev_1.png";
autoResize();
window.addEventListener('resize', autoResize);

/** @type {NodeListOf<HTMLDivElement>} */
const casillas = document.querySelectorAll(".casilla");
const x = "img/x.png";
const o = "img/o.png";
let turnoActual = x;
 let indises =new Array();

//console.log("contador mucho aaantesssssss ", contador);
["click", "touchstart"].forEach(even => {
    casillas.forEach(casilla => { 
        casilla.addEventListener(even, () => {
            let index = Array.from(casillas).indexOf(casilla);       
            indises.push(index);
            let imagen = casilla.querySelector("img");
                         
            if (!imagen.hasAttribute("src")) {                
                if (turnoActual === x) {
                    imagen.src = turnoActual;
                    turnoActual = o;

                } else {
                    imagen.src = turnoActual;
                    turnoActual = x;
                }
                console.log("el lengt es "+indises.length)
                if(indises.length>5){
                    if(indises.length===6){
                         casillas[indises[0]].querySelector("img").style.opacity = "20%"
                    }else{
                     casillas[indises[1]].querySelector("img").style.opacity = "20%"
                     let img= casillas[indises[0]].querySelector("img")
                     img.removeAttribute("src");
                     indises.shift();
                     img.style.opacity="1";
                    }
                }
            }

            let patronGanador = ComprobarGanador();

            console.log("clicado", casilla.id);
        });
    });

});



