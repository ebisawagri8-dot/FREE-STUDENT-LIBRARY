const books = [
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        image: "https://covers.openlibrary.org/b/title/Pride%20and%20Prejudice-L.jpg",
        link: "https://www.gutenberg.org/ebooks/1342"
    },
    {
        title: "Alice's Adventures in Wonderland",
        author: "Lewis Carroll",
        image: "https://covers.openlibrary.org/b/title/Alice%20in%20Wonderland-L.jpg",
        link: "https://www.gutenberg.org/ebooks/11"
    },
    {
        title: "The Adventures of Sherlock Holmes",
        author: "Arthur Conan Doyle",
        image: "https://covers.openlibrary.org/b/title/The%20Adventures%20of%20Sherlock%20Holmes-L.jpg",
        link: "https://www.gutenberg.org/ebooks/1661"
    },
    {
        title: "Dracula",
        author: "Bram Stoker",
        image: "https://covers.openlibrary.org/b/title/Dracula-L.jpg",
        link: "https://www.gutenberg.org/ebooks/345"
    }
];


// Display books
function displayBooks(bookList) {

    const bookGrid = document.querySelector(".book-grid");

    if (!bookGrid) return;

    bookGrid.innerHTML = "";

    bookList.forEach(book => {

        const card = document.createElement("div");

        card.className = "book-card";

        card.innerHTML = `
            <img src="${book.image}" alt="${book.title} cover">

            <div class="book-info">
                <h3>${book.title}</h3>
                <p>${book.author}</p>

                <a
                    href="${book.link}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="read-button"
                >
                    Read Free
                </a>
            </div>
        `;

        bookGrid.appendChild(card);
    });
}


// Search books
function searchBooks() {

    const searchInput = document.querySelector("#searchInput");

    if (!searchInput) return;

    const searchTerm = searchInput.value
        .toLowerCase()
        .trim();

    if (searchTerm === "") {
        displayBooks(books);
        return;
    }

    const results = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );

    displayBooks(results);

    if (results.length === 0) {
        const bookGrid = document.querySelector(".book-grid");

        bookGrid.innerHTML = `
            <p class="no-results">
                No books found. Try another search.
            </p>
        `;
    }
}


// Search button
const searchButton = document.querySelector("#searchButton");

if (searchButton) {
    searchButton.addEventListener("click", searchBooks);
}


// Search when pressing Enter
const searchInput = document.querySelector("#searchInput");

if (searchInput) {
    searchInput.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchBooks();
        }

    });
}


// Load books when page opens
document.addEventListener("DOMContentLoaded", function() {
    displayBooks(books);
});
