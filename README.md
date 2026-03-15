# Library Management System (React + OOP)

## Overview

This project is a simplified **Library Management System** built using **React** and **Object-Oriented Design (OOD) principles**.
It manages users, books, and borrowing transactions while demonstrating **modular design and design patterns**.

## Features

* Add new users (Student or Teacher)
* Add books to the library
* Borrow books
* Return borrowed books
* View currently borrowed books

## Subsystems

The system is divided into three main subsystems:

1. **User Management**

   * Handles creation and storage of users.
   * Uses an abstract `User` class with `Student` and `Teacher` subclasses.

2. **Book Management**

   * Manages book records and availability.

3. **Borrowing System**

   * Handles borrowing transactions and book returns.

## Design Patterns Used

### Factory Pattern

`UserFactory` is used to create different types of users (`Student` or `Teacher`) without modifying existing code.

### Singleton Pattern

`LibrarySystem` is implemented as a Singleton to ensure there is only **one central library system instance** managing users, books, and transactions.

## Main Classes

* `User` (abstract)
* `Student`
* `Teacher`
* `Book`
* `BorrowTransaction`
* `LibrarySystem`
* `UserFactory`

## Technologies

* React
* JavaScript (ES6)
* Object-Oriented Programming concepts

## How It Works

1. Users are created using the **UserFactory**.
2. Books are added to the system.
3. A user can borrow a book if it is available.
4. Borrow transactions are stored in the **LibrarySystem**.
5. Borrowed books can be viewed and returned.

## Purpose

The goal of this project is to demonstrate:

* Object-oriented programming
* Modular design
* Use of design patterns in a practical system
* Basic state management in React