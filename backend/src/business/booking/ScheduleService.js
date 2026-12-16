// M2 – DDD 2.2
class ScheduleService {
  constructor(scheduleRepo, reservationRepo, conflictChecker, staffDirectory) {
    this.scheduleRepo = scheduleRepo;
    this.reservationRepo = reservationRepo;
    this.conflictChecker = conflictChecker;
    this.staffDirectory = staffDirectory;
  }

  // 
  createRoom(name, capacity, type) {
    throw new Error("TODO: ScheduleService.createRoom");
  }

  // transaksion + lockForScheduling + ConflictChecker
  scheduleClass(data) {
    throw new Error("TODO: ScheduleService.scheduleClass");
  }

  // 
  updateClass(classId, data) {
    throw new Error("TODO: ScheduleService.updateClass");
  }

  // klasa + rezervimet AKTIV në të njëjtin transaksion
  cancelClass(classId) {
    throw new Error("TODO: ScheduleService.cancelClass");
  }

  // 
  listClasses(from, to) {
    throw new Error("TODO: ScheduleService.listClasses");
  }

  // 
  getClassInfo(classId) {
    throw new Error("TODO: ScheduleService.getClassInfo");
  }
}

module.exports = ScheduleService;
