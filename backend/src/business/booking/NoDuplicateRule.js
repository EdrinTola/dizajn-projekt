const BookingRule = require("./BookingRule");

// M2
class NoDuplicateRule extends BookingRule {
  constructor(reservationRepo) {
    super();
    this.reservationRepo = reservationRepo;
  }

  // pa rezervim jo të anuluar për klasën
  check(memberId, classInfo) {
    throw new Error("TODO: NoDuplicateRule.check");
  }
}

module.exports = NoDuplicateRule;
