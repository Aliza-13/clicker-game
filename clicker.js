
let pisteet = 0;
let pisteetPerSekunti = 0;

const kuva = document.getElementById('kuva');
const pisteetElementti = document.getElementById('pisteet');
const ppsElementti = document.getElementById("pps");

function paivitaPisteet() {
    pisteetElementti.textContent = 'insects: ' + pisteet;
    ppsElementti.textContent = 'pisteet / s: ' + pisteetPerSekunti;
}

kuva.addEventListener('click', () => {
    pisteet += 1;
    paivitaPisteet();
  
kuva.classList.add('shake');

setTimeout(() => {
    kuva.classList.remove('shake');
}, 200);


//Pisteitä sekunissa
window.buyUpgrade = function () {
    if (pisteet >= 50) {
        pisteet -= 50;
        pisteetPerSekunti += 1;
        paivitaPisteet();
    }
};

//Ajastin 
setInterval(() => {
    if (pisteetPerSekunti > 0) {
        pisteet += pisteetPerSekunti;
        paivitaPisteet();
    }
}, 1000);

paivitaPisteet();

})