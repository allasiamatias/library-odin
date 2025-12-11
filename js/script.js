const bookCard = document.querySelector(".book-card")
const bookCardTitle = document.querySelector(".book-card-title")
const bookCardAuthor = document.querySelector(".book-card-author")
const bookCardPages = document.querySelector(".book-card-pages")
const bookCardReadStatus = document.querySelector(".book-card-read")
const section = document.querySelector(".section")

const myLibrary = [
    {
        id:crypto.randomUUID(),
        title: "El Principito",
        author: "Antoine de Saint-Exupery",
        pages: 128,
        readStatus: true
    }
]

function Book (title, author, pages, readStatus){
    this.id = crypto.randomUUID()
    this.title = title
    this.author = author
    this.pages = pages
    this.readStatus = readStatus
}

function addBookTolibrary(title, author, pages, readStatus){
    let newBook = new Book(title,author, pages, readStatus) 
    myLibrary.push(newBook)
}

