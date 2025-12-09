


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

