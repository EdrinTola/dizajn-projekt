// M2 – DDD 2.3
class BookingService {
  constructor(reservationRepo, scheduleService, rules, membershipProvider) {
    this.reservationRepo = reservationRepo;
    this.scheduleService = scheduleService;
    this.rules = rules;
    this.membershipProvider = membershipProvider;
  }

  // rregullat, pastaj reservationRepo.saveIfFree
  book(memberId, classId) {
    throw new Error("TODO: BookingService.book");
  }

  // së paku 2 orë para klasës
  cancelReservation(reservationId) {
    throw new Error("TODO: BookingService.cancelReservation");
  }

  // 
  markAttendance(reservationId, present) {
    throw new Error("TODO: BookingService.markAttendance");
  }

  // përdor membershipProvider.getMemberSummary
  listParticipants(classId) {
    throw new Error("TODO: BookingService.listParticipants");
  }
}

module.exports = BookingService;
