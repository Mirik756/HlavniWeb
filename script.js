let jmeno = prompt("Zadejte své jméno:");
let prijmeni = prompt("Zadejte své příjmení:");
let vek = prompt("Zadejte svůj věk:");

document.getElementById("jmeno").innerText = jmeno;
document.getElementById("prijmeni").innerText = prijmeni;
document.getElementById("vek").innerText = vek;

if (vek < 18) {
    alert("Jste nezletilý.");
}
else {
    alert("Jste zletilý.");
}
