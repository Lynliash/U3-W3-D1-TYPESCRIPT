// 1) i tipi primitivi sono:
// string
// number
// boolean
// null
// undefined
// any
// 2)
var name = "Francesco";
console.log("Nome", name);
var age = 27;
console.log("Età", age);
var studyingTS = true;
console.log("Stai studiando Typescript", studyingTS);
// 3)
var greet = function (name) {
    return "Ciao " + name;
};
// 4)
var sum = function (a, b) {
    return a + b;
};
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%).
//  Usa i tipi appropriati.
var prezzoConIva = function (price) {
    var iva = (price * 22) / 100;
    return price + iva;
};
console.log(prezzoConIva(20));
// 6)
var concatenazione = function (p1, p2) {
    var concatena = p1 + p2;
    return concatena.length;
};
// 7)
// il type union serve ad definire due o più TIPI da poter assegnare a una variabile
var unione = "sium";
// 8)
var treTipi = 1;
var giornoDiOggi = "Lunedì";
// 10)
var numbers = [1, 2, 3];
// 11)
// Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri
var arrayTupla = ["paolo", "paolo", "paolo", 2, 3];
// 15)
var students = [
    {
        nome: "paolo",
        voto: 18,
    },
    {
        nome: "Ugo",
        voto: 3,
    },
];
// 17)
var car = {
    modello: "fiat",
    anno: 2008,
    sedili: 4,
    carburante: "gas",
};
