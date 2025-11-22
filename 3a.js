const readline = require('readline');

let tab = [34, 12, 5, 67, 23, 89, 2, 45, 78, 11];
/* działania 
0 i 9 dodaj
np. tab[0] + tab[9]

1 i 8 odejmij
2 i 7 pomnóż
3 i 6 podziel
4 i 5 średnia arytmetyczna
operatory do działań: + - * /
*/

console.log("Dodawanie: " + (tab[0] + tab[9]));
console.log("Odejmowanie: " + (tab[1] - tab[8]));
console.log("Mnożenie: " + tab[2] * tab[7]);
console.log("Dzielenie: " + (tab[3] / tab[6]));
console.log("Średnia arytmetyczna: " + ( (tab[4] + tab[5]) / 2 ));

console.log(parseFloat("123") + 45); //168
console.log(123 + "45"); //168
console.log(1*"123" + 45); //168 
console.log("123" - 45); //78
console.log("123" * "2"); //246

console.log(tab.filter( 
        function (e) 
            { 
                return e % 2 === 0 
            } 
        ));
         //parzyste
console.log(tab.filter( e => e % 2 !== 0 ));

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Podaj liczbę: ', (answer) => {
    const num = parseFloat(answer.replace(',', '.'));
    if (Number.isNaN(num)) {
        console.log('To nie jest poprawna liczba.');
    } else {
        console.log('Wczytana liczba:', num);
        // tutaj możesz użyć zmiennej num dalej
    }
    rl.close();
});