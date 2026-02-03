/*
Refaktorálva: 2026-02-03, Csendes Dóra, I-N
*/

function calcSurface(radius, height) {
    if(radius > 10000000 || height > 10000000) {
        throw new Error("Hiba! Túl nagy szám!")
    }
    if(radius <= 0 || height <= 0) {
        throw new Error("Hiba! Túl kis szám!")
    }
    let surface =
        2 * Math.PI * Math.pow(radius, 2) +
        2 * Math.PI * radius * height;
    return surface;
}

function isGoodInput(input) {
    let inputStr = String(input);
    if(inputStr.match(/^[0-9.]+$/)) {
        return true;
    }else {
        return false;
    }
}

export { calcSurface, isGoodInput }
