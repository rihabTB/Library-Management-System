import { useState } from "react";
import library from "../services/LibrarySystem";
import UserFactory from "../services/UserFactory";

function AddUser() {

  const [name, setName] = useState("");
  const [type, setType] = useState("Student");

  const addUser = () => {

    const user = UserFactory.createUser(type, name);

    library.addUser(user);

    alert("User added!");

    setName("");

  };

  return (

    <div>

      <h2>Add User</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select onChange={(e) => setType(e.target.value)}>

        <option>Student</option>
        <option>Teacher</option>

      </select>

      <button onClick={addUser}>Add User</button>

    </div>

  );

}

export default AddUser;