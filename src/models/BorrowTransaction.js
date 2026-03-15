class BorrowTransaction {
  constructor(user, book) {
    this.user = user;
    this.book = book;
    this.returned = false;
  }
}

export default BorrowTransaction;