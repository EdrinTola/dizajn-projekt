// M1 – abonimi (DDD 1.2 S dhe T, 2.3)
class Subscription {
  constructor(id, memberId, planId, startDate, endDate, price, status) {
    this.id = id;
    this.memberId = memberId;
    this.planId = planId;
    this.startDate = startDate;
    this.endDate = endDate;
    this.price = price;
    this.status = status;
  }

  // SKADUAR nëse status = AKTIV dhe date > endDate; përndryshe status
  statusOn(date) {
    throw new Error("TODO: Subscription.statusOn");
  }

  // true nëse status = AKTIV dhe startDate ≤ date ≤ endDate
  isActiveOn(date) {
    throw new Error("TODO: Subscription.isActiveOn");
  }

  // true nëse start ≤ endDate dhe end ≥ startDate
  overlaps(start, end) {
    throw new Error("TODO: Subscription.overlaps");
  }

  // price − paid
  balance(paid) {
    throw new Error("TODO: Subscription.balance");
  }

  // NE_PRITJE → AKTIV, kur borxhi është 0
  activate() {
    throw new Error("TODO: Subscription.activate");
  }

  // NE_PRITJE ose AKTIV → ANULUAR
  cancel(today) {
    throw new Error("TODO: Subscription.cancel");
  }
}

module.exports = Subscription;
