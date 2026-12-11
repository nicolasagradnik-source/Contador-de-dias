const Evento=("Mi cumple");
console.log("Evento:" ,Evento);
const cumple = new Date("2027-4-15");
const diaDeLaSemana = cumple.getDay();
if (diaDeLaSemana === 0  || diaDeLaSemana === 6) {
  console.log("Es fin de Semana 🥳");
}

function calcularDiasQueFaltan(fecha) {
  const hoy = new Date();
  const dias = (fecha - hoy) / (8.64e+7);
  return  Math.round (dias);
}
function armarMensaje(dias, nombreEvento) {

if (dias < 0) {
 return("Ya pasó hace " + ((Math.round (dias * -1))) + " días");
} else if (dias === 0) {
 return("¡Es hoy! 🎉");
} else if (dias === 1) {
 return("falta 1  día");
} else if (dias >= 2 && dias  <= 7) {
 return("¡Ya casi!");
} else if (dias >= 100) {
  return("Uff, falta un montón");
} else {
 return("Faltan " + ((Math.round (dias))) + " días " + "para " + nombreEvento);
}
}
const diasQueFaltan = calcularDiasQueFaltan(cumple); 
const mensaje = armarMensaje(diasQueFaltan, Evento);
 console.log(mensaje);
const nombres = ["Navidad", "Año Nuevo", "Cumple Eze"];
const fechas  = ["2026/12/25","2027/01/01","2027/07/10"]
for (let i = 0; i < nombres.length; i++) {
  const DiasQueFaltanPara = calcularDiasQueFaltan(new Date(fechas[i]));
  const mensaje = armarMensaje(DiasQueFaltanPara, nombres[i]);
  console.log(mensaje) ; 
}
const TresFechasImportantes =  [
{nombre: "Navidad", Fecha: "2026/12/25", Emoji: "🌲"},
{nombre: "Año Nuevo", Fecha: "2027/01/01", Emoji: "😎"},
{nombre: "Cumple Eze", Fecha: "2027/07/10", Emoji: "😁"}
];
for (let i = 0; i < TresFechasImportantes.length; i++) {
const GuardaLosDias = calcularDiasQueFaltan(new Date(TresFechasImportantes[i].Fecha))
const mensaje = armarMensaje(GuardaLosDias, TresFechasImportantes[i].nombre) 
console.log (mensaje,TresFechasImportantes[i].Emoji); 
}

const DiasQueQuedan = [
{nombre: "Navidad", Fecha: "2026/12/25", Emoji: "🌲"},
{nombre: "Año Nuevo", Fecha: "2027/01/01", Emoji: "😎"},
{nombre: "Cumple Eze", Fecha: "2027/07/10", Emoji: "😁"}
];

let masCerca = DiasQueQuedan[0];

for (let i = 1; i < DiasQueQuedan.length; i++) {
  if (DiasQueQuedan[i].Fecha < masCerca.Fecha) {
    masCerca = DiasQueQuedan[i];
  }
}

console.log("El evento más cercano es", masCerca.nombre, masCerca.Emoji);
const evento = prompt("¿Como se llama el Evento?");
const DiaEvento = prompt("¿Cuando es?");
if (evento === "" || evento === null)
console.log("Escribi tu fecha que quieras y cuando es"); 
else {
const GuardaLosDias = calcularDiasQueFaltan(new Date(DiaEvento))
const mensaje = armarMensaje(GuardaLosDias,evento) 
if (isNaN(GuardaLosDias)) {
    console.log("La fecha tiene que ser una fecha");
  } else {
    console.log(evento, "Faltan", GuardaLosDias, "dias");
  }
}