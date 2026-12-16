// M2 – DDD 2.6
class ConflictChecker {
  constructor(scheduleRepo) {
    this.scheduleRepo = scheduleRepo;
  }

  // hedh ValidationError kur ka përplasje
  checkRoom(roomId, start, end, excludeId) {
    throw new Error("TODO: ConflictChecker.checkRoom");
  }

  // 
  checkTrainer(trainerId, start, end, excludeId) {
    throw new Error("TODO: ConflictChecker.checkTrainer");
  }

  // 
  checkCapacity(capacity, room) {
    throw new Error("TODO: ConflictChecker.checkCapacity");
  }
}

module.exports = ConflictChecker;
