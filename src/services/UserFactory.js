/*Factory Pattern*/
import Student from "../models/Student";
import Teacher from "../models/Teacher";

class UserFactory {

  static createUser(type, name) {

    const id = Date.now();

    if (type === "Student") {
      return new Student(id, name);
    }

    if (type === "Teacher") {
      return new Teacher(id, name);
    }

  }

}

export default UserFactory;