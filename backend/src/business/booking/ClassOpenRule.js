const BookingRule = require("./BookingRule");

// M2
class ClassOpenRule extends BookingRule {

  // status = PLANIFIKUAR dhe startsAt në të ardhmen
  check(memberId, classInfo) {
    throw new Error("TODO: ClassOpenRule.check");
  }
}

module.exports = ClassOpenRule;
