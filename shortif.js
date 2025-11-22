let czas = new Date();
// console.log(czas.getDay())

let sobota = (czas.getDay() == 6) ? "Tak": "Nie";
console.log("Czy dziś jest sobota? " + sobota);
