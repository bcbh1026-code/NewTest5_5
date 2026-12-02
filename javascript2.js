/******************************************************************************
------------------------------------
!LES OPPGAVETEKSTEN NØYE!
------------------------------------

1.

Bruk en vanlig 'for-løkke' til å iterere gjennom `people`-arrayet og utfør følgende:

- Hvis objektets `name`-verdi er "Otto", skal ingen av endringene nedenfor gjøres 
  på det objektet (hint: bruk `continue`-nøkkelordet).

- Lag en ny nøkkel på hvert person-objekt i arrayet kalt "city" og sett verdien
  til en random by fra `cities`-arrayen.

- Lag en ny nøkkel på hvert person-objekt kalt "title" og sett den til "Mr." for
  menn og "Ms." for kvinner.
	
- Øk alderen med 2.

- Legg til "coding" i begynnelsen av hobby-arrayet i hvert objekt.

Bruk `console.log(people)` etter løkken for å sjekke at endringene er riktige.

Bruk løkken din til å regne ut den kombinerte alderen til alle person-objektene 
og lagre det i variabelen `combinedAge`.

**PS**: Bruk kun én løkke for å gjøre alle de ovennevnte stegene.

Deretter, etter løkken, bruk den kombinerte alderen til å regne ut gjennomsnittsalderen
for alle, og lagre det i variabelen `averageAge`.

Gjør beregningene ETTER at du legger til to år på alderen, og husk, hopp over Otto!

******************************************************************************/

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
  {
    name: "Thomas",
    male: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"],
  },
  {
    name: "Susan",
    male: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"],
  },
  {
    name: "Monica",
    male: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"],
  },
  {
    name: "Avery",
    male: true,
    age: 28,
    hobbies: ["writing", "games", "memes"],
  },
  {
    name: "Phillip",
    male: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"],
  },
  {
    name: "Otto",
    male: true,
    age: 36,
    hobbies: ["movies", "cinema", "music"],
  },
  {
    name: "Annabelle",
    male: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping"],
  },
  {
    name: "Cathy",
    male: false,
    age: 18,
    hobbies: ["design", "drawing", "css"],
  },
];
let combinedAge = 0;

// Skriv koden for oppgave 1 her

let averageAge = 0;
const ii = 0;
/******************************************************************************/

//Otto is not included

for (let ii = 0; ii < people.length; ii++) {
  if (people[ii] === "Otto") {
    continue;
  } else {
    people[ii].city = cities[Math.floor(Math.random() * cities.length)];
    people[ii].title = people[ii].male ? "Mr." : "Ms.";
    people[ii].age += 2;
    people[ii].hobbies.unshift("coding");
  }
  combinedAge += people[ii].age;
  console.log(people[ii].city);
  console.log(people[ii].title);
  console.log(people[ii].age);
  console.log(people[ii].hobbies);
}
console.log(combinedAge);

//oppgave 2

//const results = [];
function diceRoller(amount, sides = 6) {
  const results = [];

  for (let ii = 0; ii < amount; ii++) {
    const roll = Math.floor(Math.random() * sides) + 1;
    results.push(roll);
  }

  return results;
}

console.log(diceRoller(4));
console.log(diceRoller(6));
console.log(diceRoller(5, 20));

//oppgave 3

function cleanText(words) {
  const cleanedWords = [];

  for (const word of words) {
    const cleanedWord = word.trim().toLowerCase();
    cleanedWords.push(cleanedWord);
  }

  return cleanedWords.join(" ");
}

const exampleArray = [
  " thIS",
  "teXt  ",
  " nEeds ",
  "to",
  "BE",
  "cleANED   ",
  " Up",
];
console.log(cleanText(exampleArray));

//oppgave 4

function doubleSwap(string, charA, charB) {
  let resultat = "";

  for (const tegn of string) {
    if (tegn === charA) {
      resultat += charB;
    } else if (tegn === charB) {
      resultat += charA;
    } else {
      resultat += tegn;
    }
  }

  return resultat;
}
