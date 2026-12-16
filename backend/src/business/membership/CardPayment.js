const PaymentMethod = require("./PaymentMethod");

// M1
class CardPayment extends PaymentMethod {

  // KARTELE
  code() {
    throw new Error("TODO: CardPayment.code");
  }

  // 
  process(amount) {
    throw new Error("TODO: CardPayment.process");
  }
}

module.exports = CardPayment;
