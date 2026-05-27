const sumar = function(a, b) {
  return a + b;
};
const descontar = (precio, descuento) => precio - descuento;
const iva = (precio) => precio * 0.21;


let PrecoBase = 1000;
let descuento = 150;
const IVA = iva(PrecoBase);
const precioconIVA = sumar(PrecoBase, IVA);
const precioFinal = descontar(precioconIVA, descuento);

// Resultados en consola
console.log("Precio base: " + PrecoBase.toFixed(2));
console.log("IVA (21%): " + IVA.toFixed(2));
console.log("Precio + IVA: " + precioconIVA.toFixed(2));
console.log("Descuento: -" + descuento.toFixed(2));
console.log("─────────────────────────────");
console.log("Precio final: " + precioFinal.toFixed(2));