// M2 – rezervimi (DDD 2.5)
class Reservation {
  constructor(id, memberId, classId, reservedOn, status) {
    this.id = id;
    this.memberId = memberId;
    this.classId = classId;
    this.reservedOn = reservedOn;
    this.status = status;
  }

  // status = AKTIV
  isActive() {
    throw new Error("TODO: Reservation.isActive");
  }

  // AKTIV → ANULUAR
  cancel() {
    throw new Error("TODO: Reservation.cancel");
  }

  // AKTIV → PREZENT ose MUNGOI
  markAttendance(present) {
    throw new Error("TODO: Reservation.markAttendance");
  }
}

module.exports = Reservation;
