import User from "./User";

class Student extends User {
  constructor(id, name) {
    super(id, name);
    this.type = "Student";
  }
}

export default Student;