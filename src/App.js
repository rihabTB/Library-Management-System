import "./App.css";
import AddUser from "./components/AddUser";
import AddBook from "./components/AddBook";
import BorrowBook from "./components/BorrowBook";
import BorrowedBooks from "./components/BorrowedBooks";

function App() {
  return (
    <div className="library-container">

      <h1>📚 Library Management System 📚</h1>

      <div className="shelf">

        <div className="shelf-section">
          <AddUser />
        </div>

        <div className="shelf-section">
          <AddBook />
        </div>

        <div className="shelf-section">
          <BorrowBook />
        </div>

        <div className="shelf-section">
          <BorrowedBooks />
        </div>

      </div>

    </div>
  );
}

export default App;