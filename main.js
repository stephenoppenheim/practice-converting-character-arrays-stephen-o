
// Task 1: Decode messages
const message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
const message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
const message3 = "!elpoep rehto morf tnereﬃd on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
const message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

const decodedMessage1 = message1.split("").reverse().join("");
const decodedMessage2 = message2.split("").reverse().join("");
const decodedMessage3 = message3.split("").reverse().join("");
const decodedMessage4 = message4.split("").reverse().join("");

console.log("Decoded message one:", decodedMessage1);
console.log();
console.log("Decoded message two:", decodedMessage2);
console.log();
console.log("Decoded message three:", decodedMessage3);
console.log();
console.log("Decoded message four:", decodedMessage4);
console.log();

// Task 2: Create and decode messages
const newMessage1 = "Strive not to be a success, but rather to be of value";
const newMessage2 = "In life, all good things come hard, but wisdom is the hardest to come by.";
const newMessage3 = "Someone is sitting in the shade today because someone planted a tree a long time ago.";
const newMessage4 = "I can't change the direction of the wind, but I can adjust my sails to always reach my destination.";

const encodedMessage1 = newMessage1.split("").reverse().join("");
const encodedMessage2 = newMessage2.split("").reverse().join("");
const encodedMessage3 = newMessage3.split("").reverse().join("");
const encodedMessage4 = newMessage4.split("").reverse().join("");

console.log("Encoded message one:", encodedMessage1);
console.log();
console.log("Encoded message two:", encodedMessage2);
console.log();
console.log("Encoded message three:", encodedMessage3);
console.log();
console.log("Encoded message four:", encodedMessage4);
console.log();

console.log("TEST NEW BRANCH!")
console.log("THIS IS A BRANCH OF A BRANCH!")