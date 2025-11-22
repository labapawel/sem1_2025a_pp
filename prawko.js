const readline = require('readline');
const fs = require('fs');

function prompt(question = '') {
    if (question) fs.writeSync(process.stdout.fd, question);
    const BUFSIZE = 1024;
    const buffer = Buffer.alloc(BUFSIZE);
    let input = '';
    while (true) {
        const bytes = fs.readSync(process.stdin.fd, buffer, 0, BUFSIZE, null);
        if (bytes <= 0) break;
        input += buffer.toString('utf8', 0, bytes);
        if (input.includes('\n')) break;
    }
    return input.replace(/\r?\n$/, '');
}


let age = 0;

function wiek(pytanie){
let age = 0;
while(isNaN(age) || age <= 0){
    let input = prompt(pytanie);
    age = Number(input.trim());
  }
return age;
}

age = wiek("Ile masz lat? ");

let kategorie = [];
while(true){
    let input = prompt("Podaj kategorie prawa jazdy (A, B, C, D) lub 'koniec' aby zakończyć: ");
    input = input.trim().toUpperCase();
    if(input !== "KONIEC"){
        if(["AM", "A", "A1", "A2", "B", "B1", "C", "D", "E", "T", "C1", "D1"].includes(input)){

                let czas= wiek(`ile lat masz kat ${input}: `);


            kategorie.push({kat: input, czas: czas});
        } else {
            console.log("Niepoprawna kategoria. Spróbuj ponownie.");
        }
    } else {
        break;
    }
}


console.log(`Masz ${age} lat.`);