const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function info(lat){
    let age = Number(lat.trim());
    if(isNaN(age)){
        throw new Error('Podana wartość nie jest liczbą.');
    }
    console.log(`Masz ${age} lat.`);
}

rl.question('Ile masz lat? ', (answer) => {
    try{
        info(answer);
    } catch (error){
        console.log(`Wystąpił błąd: ${error.message}`);
    } finally{
        console.log('Koniec działania programu.');
    }
    console.log('Dziękuję za skorzystanie z programu.');
    rl.close();
});