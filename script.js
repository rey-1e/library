const Library = [];

// Select the table body specifically
let tableBody = document.querySelector("#library-body");
let button = document.querySelector("button");

button.addEventListener("click", () => {
    let title = prompt("ENTER THE BOOK TITLE");    
    if(title == "") return;
    let author = prompt("ENTER THE NAME OF AUTHOR");
    let pages = parseInt(prompt("ENTER THE NUMBER OF PAGES")) || 0;
    let readInput = prompt("HAVE YOU READ THIS BOOK? (yes/no)");
    let read = readInput ? readInput.toLowerCase().slice(0, 1) === "y" : false;

    createBook(title, author, pages, read);
    joinContent();
});

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID(); // Slice for a cleaner display ID
    this.title = title; 
    this.author = author;
    this.pages = pages; 
    this.read = read ? "Yes" : "No"; // Standardize display string
}

function createBook(title, author, pages, read) {
    let newBook = new Book(title, author, pages, read);
    Library.push(newBook);
}

// Add example book
createBook("AROUND THE WORLD IN 80 DAYS", "JULIUS VERNE", 100, true);

function joinContent() {
    // Clear the table body ONCE before starting the loop
    tableBody.innerHTML = "";

    Library.forEach((element) => {
        let row = document.createElement("tr");

        let ID = document.createElement("td");
        ID.innerText = element.id;
        let TITLE = document.createElement("td");
        TITLE.innerText = element.title;
        let AUTHOR = document.createElement("td");
        AUTHOR.innerText = element.author;
        let PAGES = document.createElement("td");
        PAGES.innerText = element.pages;
        let READ = document.createElement("td");
        READ.innerText = element.read;

        row.appendChild(ID);
        row.appendChild(TITLE);
        row.appendChild(AUTHOR);
        row.appendChild(PAGES);
        row.appendChild(READ);

        tableBody.appendChild(row);
    });
}

// Initial draw
joinContent();
