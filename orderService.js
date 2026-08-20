const bestellungen = require("./data");

function findOrderById(id) {
  return bestellungen.find((bestellung) => bestellung.id === id);
}

function loadOrderById(id, callback) {
  console.log("Asynchrone Anfrage startet...");

  setTimeout(() => {
    const bestellung = findOrderById(id);

    if (!bestellung) {
      callback(new Error(`Keine Bestellung mit der ID ${id} gefunden.`));
      return;
    }

    callback(null, bestellung);
  }, 1500);
}

module.exports = {
  findOrderById,
  loadOrderById,
};
