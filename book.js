// Book constructor
function Book(title, author, year) {
  this.title = title;
  this.author = author;
  this.year = year;
}

// Array to store books
const books = [];

// Add a book
function addBook(title, author, year) {
  const book = new Book(title, author, year);
  books.push(book);
  console.log(`Added: ${title}`);
}

// Show all books
function showBooks() {
  console.log("\n Library Catalog:");
  books.forEach((b, i) => {
    console.log(`${i + 1}. "${b.title}" by ${b.author} (${b.year})`);
  });
}

// Search book by title
function searchBook(keyword) {
  console.log(`\n Searching for "${keyword}"...`);
  const found = books.filter(b => b.title.toLowerCase().includes(keyword.toLowerCase()));
  if (found.length > 0) {
    found.forEach(b => console.log(`Found: "${b.title}" by ${b.author} (${b.year})`));
  } else {
    console.log("No books found!");
  }
}

// Example usage:
addBook("Harry Potter", "J.K. Rowling", 1997);
addBook("The Hobbit", "J.R.R. Tolkien", 1937);
showBooks();

searchBook("harry");
