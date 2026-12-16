const BookingRule = require("./BookingRule");

// M2
class ActiveMembershipRule extends BookingRule {
  constructor(membershipProvider) {
    super();
    this.membershipProvider = membershipProvider;
  }

  // hasActiveMembership në datën e klasës
  check(memberId, classInfo) {
    throw new Error("TODO: ActiveMembershipRule.check");
  }
}

module.exports = ActiveMembershipRule;
