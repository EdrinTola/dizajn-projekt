// M2 – tabelat rooms dhe fitness_classes
class ScheduleRepository {
  constructor() {
    this.pool = require("../../common/db").pool;
  }


  // 
  saveRoom(room) {
    throw new Error("TODO: ScheduleRepository.saveRoom");
  }

  // 
  getRoom(id) {
    throw new Error("TODO: ScheduleRepository.getRoom");
  }

  // 
  findRoomByName(name) {
    throw new Error("TODO: ScheduleRepository.findRoomByName");
  }

  // 
  saveClass(fitnessClass, conn) {
    throw new Error("TODO: ScheduleRepository.saveClass");
  }

  // 
  updateClass(fitnessClass, conn) {
    throw new Error("TODO: ScheduleRepository.updateClass");
  }

  // 
  getClass(id, conn) {
    throw new Error("TODO: ScheduleRepository.getClass");
  }

  // 
  listClasses(from, to) {
    throw new Error("TODO: ScheduleRepository.listClasses");
  }

  // field: "room_id" ose "trainer_id"
  findOverlapping(field, id, start, end, excludeId) {
    throw new Error("TODO: ScheduleRepository.findOverlapping");
  }

  // SELECT … FOR UPDATE
  lockForScheduling(roomId, trainerId, conn) {
    throw new Error("TODO: ScheduleRepository.lockForScheduling");
  }

  // 
  updateClassStatus(id, status, conn) {
    throw new Error("TODO: ScheduleRepository.updateClassStatus");
  }
}

module.exports = ScheduleRepository;
