const PaymentMethod = require("./PaymentMethod");

// M1
class CashPayment extends PaymentMethod {

  // KESH
  code() {
    throw new Error("TODO: CashPayment.code");
  }

  // 
  process(amount) {
    throw new Error("TODO: CashPayment.process");
  }
}

module.exports = CashPayment;
