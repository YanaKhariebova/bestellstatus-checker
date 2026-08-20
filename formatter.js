function formatOrder(bestellung) {
  return `Bestellung #${bestellung.id} | Kunde: ${bestellung.customerName} | Status: ${bestellung.status} | Gesamt: ${bestellung.total} €`;
}

module.exports = formatOrder;
