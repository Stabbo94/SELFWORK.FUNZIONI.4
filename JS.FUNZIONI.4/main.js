//Esercizio

let frase = prompt('inserisci la tua frase per vedere se risulta palindroma');

let parole1 = frase.split('').join('').replace(/\W/g, "");
let parole2 = frase.split('').reverse().join('').replace(/\W/g, "");

//FUNZIONE

function checksufrase (testo){
if(parole1 == parole2){
    console.log('OUTPUT; TRUE');
} else {
    console.log('OUTPUT; FALSE');
}
}

let testo = frase;
checksufrase(testo);











