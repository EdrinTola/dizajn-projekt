// M1 – shërbimi i anëtarësisë; zbaton MembershipProvider. Specifikimet: DDD seksioni 2.2
class MembershipService {
  constructor(repo, paymentMethods = new Map()) {
    this.repo = repo;
    this.paymentMethods = paymentMethods;
  }

  // DDD 2.2
  registerMember(data) {
    throw new Error("TODO: MembershipService.registerMember");
  }

  // 
  updateMember(id, data) {
    throw new Error("TODO: MembershipService.updateMember");
  }

  // 
  createPlan(data) {
    throw new Error("TODO: MembershipService.createPlan");
  }

  // 
  updatePlan(id, data) {
    throw new Error("TODO: MembershipService.updatePlan");
  }

  // brenda transaksionit; kontrollo mbivendosjen
  createSubscription(memberId, planId, start) {
    throw new Error("TODO: MembershipService.createSubscription");
  }

  // 
  cancelSubscription(subscriptionId) {
    throw new Error("TODO: MembershipService.cancelSubscription");
  }

  // transaksion; amount ≤ borxhi; aktivizo kur borxhi = 0
  recordPayment(subscriptionId, amount, method, staffId) {
    throw new Error("TODO: MembershipService.recordPayment");
  }

  // MembershipProvider
  hasActiveMembership(memberId, onDate) {
    throw new Error("TODO: MembershipService.hasActiveMembership");
  }

  // MembershipProvider
  getMemberSummary(memberId) {
    throw new Error("TODO: MembershipService.getMemberSummary");
  }
}

module.exports = MembershipService;
