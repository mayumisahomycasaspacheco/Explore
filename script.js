const nombres = ["Próxima Centauri", "Sirio", "Tau Ceti", "TRAPPIST-1", "Centro de la Vía Láctea"];

const distancias = [4, 9, 12, 40, 26000];

const control = document.getElementById("control");
const lugar = document.getElementById("lugar");
const ida = document.getElementById("ida");
const vuelta = document.getElementById("vuelta");
const total = document.getElementById("total");
const extraterrestre = document.getElementById("extraterrestre");

function actualizar() {
    const posicion = control.value;
    const años = distancias[posicion];
    const dobles = años * 2;

    lugar.textContent = nombres[posicion];
    ida.textContent = años;
    vuelta.textContent = años;
    total.textContent = dobles;

    if (años < 5) {
        extraterrestre.textContent = "Me dejaste en visto... durante unos años.";
    }

    else if (años < 15) {
        extraterrestre.textContent = "Cuando te conteste, ya habrás terminado la universidad.";
    }

    else if (años < 100) {
        extraterrestre.textContent = "Casi una vida humana. Mejor manda mensajes largos.";
    }

    else {
        extraterrestre.textContent = "Mi respuesta llegará cuando la humanidad sea otra cosa. O no esté.";
    }
}

control.addEventListener("input", actualizar);

actualizar();