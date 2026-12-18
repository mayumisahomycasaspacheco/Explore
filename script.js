const nombres = ["Proxima Centauri", "Sirius", "Tau Ceti", "TRAPPIST-1", "Center of the Milky Way"];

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
        extraterrestre.textContent = "You left me on read... for a few years.";
    }

    else if (años < 10) {
        extraterrestre.textContent = "By the time I reply, you'll have finished college.";
    }

    else if (años < 40) {
        extraterrestre.textContent = "Almost a human lifetime. Better send long messages.";
    }

    else if (años < 100) {
        extraterrestre.textContent = "Is it really you?";
    }

    else {
        extraterrestre.textContent = "My reply will arrive when humanity is something else. Or isn't around.";
    }
}

control.addEventListener("input", actualizar);

actualizar();