// M2 – tabela reservations
class ReservationRepository {
  constructor() {
    this.pool = require("../../common/db").pool;
  }


  // transaksion: kyç klasën, numëro, ruaj vetëm kur ka vend
  saveIfFree(reservation, capacity) {
    throw new Error("TODO: ReservationRepository.saveIfFree");
  }

  // 
  getReservation(id) {
    throw new Error("TODO: ReservationRepository.getReservation");
  }

  // 
  findByClass(classId) {
    throw new Error("TODO: ReservationRepository.findByClass");
  }

  // 
  findActiveByMemberAndClass(memberId, classId) {
    throw new Error("TODO: ReservationRepository.findActiveByMemberAndClass");
  }

  // 
  updateReservationStatus(id, status) {
    throw new Error("TODO: ReservationRepository.updateReservationStatus");
  }

  // anulon rezervimet AKTIV në transaksionin e dhënë
  cancelByClass(classId, conn) {
    throw new Error("TODO: ReservationRepository.cancelByClass");
  }
}

module.exports = ReservationRepository;
