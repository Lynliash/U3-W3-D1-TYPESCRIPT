// 1) i tipi primitivi sono:
// string
// number
// boolean
// null
// undefined
// any

// 2)
const name: string = "Francesco";
console.log("Nome", name);
const age: number = 27;
console.log("Età", age);
const studyingTS: boolean = true;
console.log("Stai studiando Typescript", studyingTS);

// 3)
const greet = (name: string) => {
  return "Ciao " + name;
};

// 4)
const sum = (a: number, b: number): number => {
  return a + b;
};

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%).
//  Usa i tipi appropriati.

const prezzoConIva = (price: number): number => {
  const iva: number = (price * 22) / 100;
  return price + iva;
};

console.log(prezzoConIva(20));

// 6)

const concatenazione = (p1: string, p2: string): number => {
  const concatena = p1 + p2;
  return concatena.length;
};

// 7)
// il type union serve ad definire due o più TIPI da poter assegnare a una variabile
let unione: string | number = "sium";

// 8)
let treTipi: number | null | undefined = 1;

// 9)

type GiorniDellaSettimana = "Lunedì" | "Martedì" | "Mercoledì" | "Giovedì" | "Venerdì" | "Sabato" | "Domenica";

const giornoDiOggi: GiorniDellaSettimana = "Lunedì";

// 10)

const numbers: number[] = [1, 2, 3];

// 11)
// Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri

const arrayTupla: [string, string, string, number, number] = ["paolo", "paolo", "paolo", 2, 3];

// 12)
// con i type posso fare le Union, mentre con le interface posso creare oggetti ed estenderli

// 13)

interface Person {
  firstname: string;
  lastname: string;
  age: number;
}

// 14)

interface User {
  email: string;
  phone?: number;
}

// 15)

const students: object[] = [
  {
    nome: "paolo",
    voto: 18,
  },
  {
    nome: "Ugo",
    voto: 3,
  },
];

// 16)

interface Veicolo {
  modello: string;
  anno: number;
  sedili: number;
}

interface Auto extends Veicolo {
  carburante: string;
}

// 17)

const car: Auto = {
  modello: "fiat",
  anno: 2008,
  sedili: 4,
  carburante: "gas",
};

// 18)

// sono componenti che si possono riutilizzare e ricevono il TIPO tramite parametro

// 19)

// si

// 20)

interface Fetch<A> {
  risposta: A;
}
