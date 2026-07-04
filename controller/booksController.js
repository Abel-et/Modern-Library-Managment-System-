const booksQuery = require('../db/booksQueries')

async function getAllBooksController(req, res){
    try{
    const books = await booksQuery.getAllBooks()
    res.render('pages/books/book', {books :books})
    }catch(error){
        console.error('Fetching from database :',error)
    }

}


async function createBookGet(req, res) {
    res.render('pages/books/createBook')
}

async function createBookPost(req, res) {
    try{
        const {title , author , published , isbn ,description } = req.body 
        const safeIsbn = isbn ==='' ? null : isbn;
        await booksQuery.insertBook(title, author, published ,safeIsbn, description)
        res.redirect('/books')
    }catch(error){
        if(error.code === '23505'){
            return res.send('Error is book isbn already exists')
        }
        console.error(error)
        res.status(500).send('error saveing book')
    }
    
    
}

async function getBook(req , res){
    try{
        const id = req.params.id
    const book =  await booksQuery.selectBook(id)
    if(!book){ return res.status(404).send('Book not found')}
    res.render('pages/books/singleBook',{book : book})
    }catch(error){
        console.log('Error fetching book', error)
        res.status(500)
    }
    
}

module.exports = {
    getAllBooksController,
    createBookGet,
    createBookPost,
    getBook
}