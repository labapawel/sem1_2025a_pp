let masa = 70; // w kilogramach
let wzrost = 1.75; // w metrach
let bmi = masa / (wzrost * wzrost);

console.log("Twoje BMI wynosi: " + bmi.toFixed(2));
// BMI Categories
// >18.5 niedowaga
// 18.5–24.9 prawidłowa masa ciała
// 25.0–29.9 nadwaga
// >=30 otyłość
if(bmi>=30){
    console.log("Kategoria: Otyłość");
}else if(bmi>=25){
    console.log("Kategoria: Nadwaga");
}else if(bmi>=18.5){
    console.log("Kategoria: Prawidłowa masa ciała");
}else{
    console.log("Kategoria: Niedowaga");
}
