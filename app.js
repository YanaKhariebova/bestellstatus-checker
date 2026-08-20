const { loadOrderById } = require("./orderService");
const formatOrder = require("./formatter");

const gesuchteId = 2;

console.log("Vor dem asynchronen Aufruf.");

loadOrderById(gesuchteId, (error, bestellung) => {
  console.log("Antwort ist angekommen.");

  if (error) {
    console.log("Fehler:", error.message);
    return;
  }

  console.log("Bestellung wird formatiert.");
  console.log(formatOrder(bestellung));
});

setTimeout(() => {
  console.log("Der zweite Timer ist fertig.");
}, 500);

console.log("Das Skript läuft direkt weiter.");
