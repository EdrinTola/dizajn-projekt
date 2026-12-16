// M1 – pagesa
class Payment {
  constructor(id, subscriptionId, amount, paidOn, method, staffId) {
    this.id = id;
    this.subscriptionId = subscriptionId;
    this.amount = amount;
    this.paidOn = paidOn;
    this.method = method;
    this.staffId = staffId;
  }
}

module.exports = Payment;
