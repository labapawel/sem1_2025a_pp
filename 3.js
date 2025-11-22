
let tablica = ['Paweł','Agnieszka','Kasia','Michał','Tomek', 22];
let ileDniWMiesiacu = [31,28,31,30,31,30,31,31,30,31,30,31];

let zIndeksuJeden = tablica[1];
console.log(zIndeksuJeden, tablica[1])
console.log("ile jest elem. w tablicy tablica: " + tablica.length);

tablica.reverse();
console.log(tablica.join(" # "));
let suma = ileDniWMiesiacu.reduce( (a,b) => a + b, 0);
let srednia = suma / ileDniWMiesiacu.length;
console.log("suma dni w roku: " + suma + ", średnia dni w mies.: " + srednia.toFixed(2));

ileDniWMiesiacu.push(22);
ileDniWMiesiacu.push(42);
ileDniWMiesiacu.push(62);
ileDniWMiesiacu.push(82);


let ostWartosc = ileDniWMiesiacu.pop();

console.log("ostatnia wartość to: " + ostWartosc);
console.log(ileDniWMiesiacu);

let poczatek = ileDniWMiesiacu.shift();
console.log("pierwsza wartość to: " + poczatek);
console.log(ileDniWMiesiacu);

//dodanie na początek
ileDniWMiesiacu.unshift(11);
console.log(ileDniWMiesiacu);

ileDniWMiesiacu.sort( (a,b) => a - b );
console.log("posortowana tablica: " , ileDniWMiesiacu);