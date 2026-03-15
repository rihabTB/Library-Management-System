import { useState } from "react";
import library from "../services/LibrarySystem";

function BorrowedBooks() {

  const [borrowed, setBorrowed] = useState([]);

  const refresh = () => {

    setBorrowed([...library.getBorrowedBooks()]);

  };

  const returnBook = (bookId) => {

    library.returnBook(bookId);

    refresh();

  };

  return (

    <div>

      <h2>Borrowed Books</h2>

      <button onClick={refresh}>Refresh</button>

      <ul>

        {borrowed.map((t, index) => (

          <li key={index}>

            {t.user.name} borrowed "{t.book.title}"

            <button
              onClick={() => returnBook(t.book.id)}
              style={{marginLeft:"10px"}}
            >
              Return
            </button>

          </li>

        ))}

      </ul>

    </div>

  );

}

export default BorrowedBooks;