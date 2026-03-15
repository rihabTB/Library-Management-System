import { useState } from "react";
import library from "../services/LibrarySystem";

function BorrowBook() {

  const [userId, setUserId] = useState("");
  const [bookId, setBookId] = useState("");

  const borrow = () => {

    library.borrowBook(userId, bookId);

    alert("Book borrowed");

  };

  return (

    <div>

      <h2>Borrow Book</h2>

      <h3>Users</h3>

      <ul>
        {library.users.map(user => (
          <li key={user.id}>
            {user.name} (ID: {user.id})
          </li>
        ))}
      </ul>

      <h3>Books</h3>

      <ul>
        {library.books.map(book => (
          <li key={book.id}>
            {book.title} (ID: {book.id})
          </li>
        ))}
      </ul>

      <input
        placeholder="User ID"
        onChange={(e) => setUserId(e.target.value)}
      />

      <input
        placeholder="Book ID"
        onChange={(e) => setBookId(e.target.value)}
      />

      <button onClick={borrow}>Borrow</button>

    </div>

  );

}

export default BorrowBook;