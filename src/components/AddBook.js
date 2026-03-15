import { useState } from "react";
import library from "../services/LibrarySystem";
import Book from "../models/Book";

function AddBook() {

  const [title, setTitle] = useState("");

  const addBook = () => {

    const book = new Book(Date.now(), title);

    library.addBook(book);

    alert("Book added!");

    setTitle("");

  };

  return (

    <div>

      <h2>Add Book</h2>

      <input
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addBook}>Add Book</button>

    </div>

  );

}

export default AddBook;