// M2 – klasa e fitnesit (DDD 2.4)
class FitnessClass {
  constructor(id, name, startsAt, durationMin, capacity, level, status, trainerId, roomId) {
    this.id = id;
    this.name = name;
    this.startsAt = startsAt;
    this.durationMin = durationMin;
    this.capacity = capacity;
    this.level = level;
    this.status = status;
    this.trainerId = trainerId;
    this.roomId = roomId;
  }

  // startsAt + durationMin minuta
  endsAt() {
    throw new Error("TODO: FitnessClass.endsAt");
  }

  // PERFUNDUAR nëse status = PLANIFIKUAR dhe now ≥ endsAt()
  statusOn(now) {
    throw new Error("TODO: FitnessClass.statusOn");
  }

  // now ≥ startsAt
  hasStarted(now) {
    throw new Error("TODO: FitnessClass.hasStarted");
  }

  // start < endsAt() dhe startsAt < end
  overlaps(start, end) {
    throw new Error("TODO: FitnessClass.overlaps");
  }

  // PLANIFIKUAR dhe now < startsAt
  isBookableOn(now) {
    throw new Error("TODO: FitnessClass.isBookableOn");
  }

  // PLANIFIKUAR dhe now < startsAt → ANULUAR
  cancel(now) {
    throw new Error("TODO: FitnessClass.cancel");
  }
}

module.exports = FitnessClass;
