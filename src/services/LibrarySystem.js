/*Singleton Pattern*/
import BorrowTransaction from "../models/BorrowTransaction";

class LibrarySystem {

  constructor() {

    if (LibrarySystem.instance) {
      return LibrarySystem.instance;
    }

    this.users = [];
    this.books = [];
    this.transactions = [];

    LibrarySystem.instance = this;
  }

  addUser(user) {
    this.users.push(user);
  }

  addBook(book) {
    this.books.push(book);
  }

  borrowBook(userId, bookId) {

    const user = this.users.find(u => u.id === Number(userId));
    const book = this.books.find(b => b.id === Number(bookId));

    if (!user || !book || book.isBorrowed) return;

    book.isBorrowed = true;

    const transaction = new BorrowTransaction(user, book);

    this.transactions.push(transaction);

  }

  returnBook(bookId) {

    const transaction = this.transactions.find(
      t => t.book.id === bookId && !t.returned
    );

    if (transaction) {

      transaction.returned = true;
      transaction.book.isBorrowed = false;

    }

  }

  getBorrowedBooks() {
    return this.transactions.filter(t => !t.returned);
  }

}

const instance = new LibrarySystem();

export default instance;