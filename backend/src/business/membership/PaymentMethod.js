// M1 – mënyra e pagesës (Strategy). Mos ruaj të dhëna kartele.
class PaymentMethod {

  // "KESH" ose "KARTELE"
  code() {
    throw new Error("TODO: PaymentMethod.code");
  }

  // përpunon pagesën; hedh ValidationError kur refuzohet
  process(amount) {
    throw new Error("TODO: PaymentMethod.process");
  }
}

module.exports = PaymentMethod;
