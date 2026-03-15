import User from "./User";

class Teacher extends User {
  constructor(id, name) {
    super(id, name);
    this.type = "Teacher";
  }
}

export default Teacher;