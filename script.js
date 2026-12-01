let cislo = prompt("Zadejte číslo:");
let cislice = prompt("Zadejte číslo:");
let znak = prompt("Zadejte znak (+, -, *, /):");

let vysledek;
max = 50;
min = 1;

if (znak == "+" && (cislo <= max && cislice <= max && cislo >= min && cislice >= min)) {
    vysledek = Number(cislo) + Number(cislice);
}
else if (znak == "-" && (cislo <= max && cislice <= max && cislo >= min && cislice >= min)) {
    vysledek = cislo - cislice;
}
else if (znak == "*" && (cislo <= max && cislice <= max && cislo >= min && cislice >= min)) {
    vysledek = cislo * cislice;
}
else if (znak == "/" && (cislo <= max && cislice <= max && cislo >= min && cislice >= min)) {
    vysledek = cislo / cislice;
}
else {
    alert("Zadané číslo je mimo rozsah 1-50 nebo znak není platný.");
}
alert("Výsledek: " + vysledek);