const books = [
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        genre: "Fantasy",
        rating: 5,
        img: "https://covers.openlibrary.org/b/id/7984916-L.jpg",
        description: "A young wizard's journey to defeat the dark lord."
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        genre: "Fantasy",
        rating: 4,
        img: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
        description: "Bilbo Baggins' adventure to reclaim a lost kingdom."
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self-Help",
        rating: 5,
        img: "https://covers.openlibrary.org/b/id/9251996-L.jpg",
        description: "An easy way to build good habits and break bad ones."
    },
    {
        title: "Deep Work",
        author: "Cal Newport",
        genre: "Self-Help",
        rating: 4,
        img: "https://covers.openlibrary.org/b/id/8231991-L.jpg",
        description: "Focus on your work without distraction."
    },
        {
            title: "Sherlock Holmes",
            author: "Arthur Conan Doyle",
            genre: "Mystery",
            rating: 4,
            img: "https://covers.openlibrary.org/b/id/8225265-L.jpg",
            description: "The famous detective's adventures."
        },
        {
            title: "1984",
            author: "George Orwell",
            genre: "Dystopian",
            rating: 5,
            img: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
            description: "A dystopian novel about surveillance and control."
        },
        {
            title: "Ice Breaker",
            author: "Hans Grace",
            genre: "Romance",
            rating: 4,
            img: "https://covers.openlibrary.org/b/isbn/9781668026151-L.jpg",
            description: "A heartwarming romance set in a small town."
        },
        {
            title: "Dune",
            author: "Frank Herbert",
            genre: "Science Fiction",
            rating: 5,
            img: "https://covers.openlibrary.org/b/olid/OL7525230M-L.jpg",
            description: "A science fiction epic about politics and survival on a desert planet."
        },
        {
            title: "Sapiens",
            author: "Yuval Noah Harari",
            genre: "Non-Fiction",
            rating: 4,
            img: "https://covers.openlibrary.org/b/ISBN/9780099590088-L.jpg",
            description: "A brief history of humankind."
        }
    ];

const bookList = document.getElementById("bookList");

function renderBooks(list) {
    if (!bookList) return;
    bookList.innerHTML = "";
    list.forEach(book => {
        bookList.innerHTML += `
        <div class="card">
            <img src="${book.img}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <div class="stars">${"⭐".repeat(book.rating)}</div>
            <span>${book.genre}</span>
        </div>`;
    });
}

renderBooks(books);

// 🔍 SEARCH
function searchBooks() {
    const val = document.getElementById("search").value.toLowerCase();
    const filtered = books.filter(b => b.title.toLowerCase().includes(val));
    renderBooks(filtered);
}

// 🤖 AI-STYLE RECOMMENDATION (Similarity)
function recommend() {
    const genre = document.getElementById("genre").value;
    let result = books;

    if (genre !== "All") {
        result = books.filter(b => b.genre === genre);
    }

    result = result.sort((a, b) => b.rating - a.rating);
    localStorage.setItem("recommendations", JSON.stringify(result));
    window.location.href = "recommend.html";
}

// Load recommendations
const rec = document.getElementById("recommendedBooks");
if (rec) {
    const data = JSON.parse(localStorage.getItem("recommendations")) || [];
    data.forEach(book => {
        rec.innerHTML += `
        <div class="card highlight">
            <img src="${book.img}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <div class="stars">${"⭐".repeat(book.rating)}</div>
        </div>`;
    });
}

// 🌗 THEME TOGGLE
function toggleTheme() {
    document.body.classList.toggle("dark");
}