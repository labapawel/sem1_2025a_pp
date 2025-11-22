const cheerio = require('cheerio');
const fs = require('fs');

async function getWWW(){
let u = await fetch('https://nano-reef.pl/forums/topic/107863-pope%C5%82ni%C5%82em-rollemata/');
let html = await u.text();
//const $ = cheerio.load(html);
//$('script, style, noscript, iframe, svg').remove();
// const html1 =  $('body').html();
//.replace(/\s+/g, ' ').trim();
// console.log(html1);
fs.writeFileSync('page.html', html);
}

async function gets(){
//await getWWW();
let html = fs.readFileSync('page.html', 'utf8');
const $ = cheerio.load(html);
$('script, style, noscript, iframe, svg').remove();
html =  $('body').text().replace(/\s+/g, ' ').trim();

// console.log(html);
fs.writeFileSync("page.txt", html);
// let html=""; //pusta strona do testów
let f = await fs.readFileSync('prompt.txt', 'utf8');
let timeStart = Date.now();
// console.log(`HTML\n ${html}\n\nZADANIE\n ${f}`);
const response = fetch('http://10.40.50.151:11434/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  keepalive: true,
 dispatcher: new (await import('undici')).Agent({
                headersTimeout: 600000,  // 10 minut na nagłówki
                bodyTimeout: 600000      // 10 minut na body
            }),
  body: JSON.stringify({
    model: 'gpt-oss',
    prompt: `## dane ##\n ${html}\n\n## ZADANIE ##\n ${f}`,
    stream: false,
    options: {
        num_ctx: 2048,  // Zmniejsz kontekst
        num_thread: 4   // Zmniejsz wątki
    }
    // format: 'json',
  })
})
.then(res => res.json())
.then(data => {

    const jsonMatch = data.response.match(/```json\s*([\s\S]*?)\s*```/);
    const jsonString = jsonMatch ? jsonMatch[1] : data.response;
    // const dataJson = JSON.parse(jsonString);
    fs.writeFileSync("output.json", jsonString);
    console.log(data.response);

    // console.log("Pełna odpowiedź modelu:");
    // console.log(data.response);

    const timeEnd = Date.now();
    console.log(`Czas odpowiedzi: ${Math.floor((timeEnd - timeStart)/1000)} s`);
});
}

gets();