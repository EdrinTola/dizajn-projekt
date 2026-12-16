// E përkohshme: e lejon M2 të punojë para se M1 të jetë gati.
// Zëvendësohet me MembershipService në src/app.js.
class FakeMembershipProvider {
  async hasActiveMembership(memberId, onDate) {
    return true;
  }

  async getMemberSummary(memberId) {
    return { id: memberId, firstName: 'Anëtar', lastName: `Test ${memberId}` };
  }
}

module.exports = FakeMembershipProvider;
