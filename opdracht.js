// Je ken de uiterste basis - van zodra het iets moeilijker wordt slaag je er niet in om
// de opgave tot een goed resultaat te brengen of haak je af.

// OEF 1 ok

let leeftijd = 15;

if (leeftijd >= 18) {
  console.log("Toegang toegestaan");
} else {
  console.log("Toegang geweigerd");
}

// OEF 2 ok

let getal = 6;

if (getal > 0) {
  console.log("Postief " + getal);
} else if (getal < 0) {
  console.log("Negatief " + getal);
} else {
  console.log("Het is exact 0" + getal);
}

// OEF 3 ok

let cijfer = 6;
if (cijfer % 2 === 0) {
  console.log(cijfer + "is even");
} else {
  console.log(cijfer + "is oneven");
}

// OEF 4  HELP  niet ok
let bedrag = 60
let korting = 0
let eindprijs = bedrag

if (bedrag > 50) {
  korting = bedrag * 0.10;
  eindprijs = bedrag - korting;
}

console.log("Eindprijs is "+ eindprijs);


// OEF 5 ok

let score = 12;

if (score < 10) {
  console.log("Onvoldoende");
} else if (score >= 18) {
  console.log("Grote onderscheiding");
} else if (score <= 13) {
  console.log("Voldoende");
} else {
  console.log("Onderscheiding");
}

// OEF 6 ok

for (i = 0; i <= 10; i++) {
  console.log(i);
}

// OEF 7  ok

let afteller = 10

while (afteller >0) {
  console.log("Nog " + afteller + " seconden...");afteller--
  
}
console.log("Start!");

//OEF 8 je hebt hier geen array - toch gebruik je het als een array

//let speciaalGetal = 7
//som = i * speciaalGetal
//for (let i = 1; i < som.length; i++) {
//console.log(i+" x " + speciaalGetal + " = " + som );

//}

// OEF 9 ok

for (i = 0; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// OEF 10 niet ok

//for (i = 0; i <= 50; i++) {
//  if (condition) {

//   }
//}

// OEF 11 niet ok

//let spaargeld = 0
//let extraGeld = 15
//let weken = 0

//while (extraGeld* weken)

// OEF 12
