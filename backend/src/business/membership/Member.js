// M1 – anëtari (DDD 1.1)
class Member {
  constructor(id, firstName, lastName, birthDate, phone, email, registeredOn) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.birthDate = birthDate;
    this.phone = phone;
    this.email = email;
    this.registeredOn = registeredOn;
  }

  // kthen emrin e plotë
  fullName() {
    throw new Error("TODO: Member.fullName");
  }
}

module.exports = Member;
