// M1 – i vetmi që prek tabelat members, plans, subscriptions, payments. Transaksionet: common/db runInTransaction
class MembershipRepository {
  constructor(pool = require("../../common/db").pool) {
    this.pool = pool;
  }

  // 
  saveMember(member) {
    throw new Error("TODO: MembershipRepository.saveMember");
  }

  // 
  updateMember(member) {
    throw new Error("TODO: MembershipRepository.updateMember");
  }

  // 
  getMember(id) {
    throw new Error("TODO: MembershipRepository.getMember");
  }

  // 
  findMemberByEmail(email) {
    throw new Error("TODO: MembershipRepository.findMemberByEmail");
  }

  // 
  savePlan(plan) {
    throw new Error("TODO: MembershipRepository.savePlan");
  }

  // 
  updatePlan(plan) {
    throw new Error("TODO: MembershipRepository.updatePlan");
  }

  // 
  getPlan(id) {
    throw new Error("TODO: MembershipRepository.getPlan");
  }

  // 
  saveSubscription(subscription) {
    throw new Error("TODO: MembershipRepository.saveSubscription");
  }

  // me kyçje rreshti kur jepet conn
  getSubscription(id, conn) {
    throw new Error("TODO: MembershipRepository.getSubscription");
  }

  // 
  findSubscriptionsByMember(memberId) {
    throw new Error("TODO: MembershipRepository.findSubscriptionsByMember");
  }

  // 
  updateSubscriptionStatus(id, status, conn) {
    throw new Error("TODO: MembershipRepository.updateSubscriptionStatus");
  }

  // 
  savePayment(payment, conn) {
    throw new Error("TODO: MembershipRepository.savePayment");
  }

  // 
  sumPayments(subscriptionId, conn) {
    throw new Error("TODO: MembershipRepository.sumPayments");
  }
}

module.exports = MembershipRepository;
