// M1 – plani i abonimit
class Plan {
  constructor(id, name, durationMonths, price, description) {
    this.id = id;
    this.name = name;
    this.durationMonths = durationMonths;
    this.price = price;
    this.description = description;
  }

  // data e mbarimit sipas kohëzgjatjes
  endDateFrom(start) {
    throw new Error("TODO: Plan.endDateFrom");
  }
}

module.exports = Plan;
