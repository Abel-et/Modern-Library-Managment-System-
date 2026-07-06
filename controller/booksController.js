const booksQuery = require("../db/booksQueries");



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
        const {title , author , published , isbn ,description ,enabled} = req.body 
        const safeIsbn = isbn ==='' ? null : isbn;
        const isEnabled = enabled === 'true';
        await booksQuery.insertBook(title, author, published ,safeIsbn, description ,enabled)
        res.redirect('/books')
    }catch(error){
        if(error.code === '23505'){
            return res.send('Error is book isbn already exists')
        }
        console.error(error)
        res.status(500).send('error saving book')
    }
    
    
}

async function getBook(req , res){
    try{
    const {id} = req.params
    const book =  await booksQuery.selectBook(id)
    const review = await booksQuery.getReviewer(id)
    console.table(review)
    console.log('reviewer table')
    if(!book){ return res.status(404).send('Book not found')}
    res.render('pages/books/singleBook',{book : book, reviews:review})
    }catch(error){
        console.log('Error fetching book', error)
        res.status(500)
    }
    
}
async function editBookGet(req , res){
    const id = req.params.id
    const book = await booksQuery.selectBook(id)

     // 2. Fetch the reviews for this specific book

     if (book && book.published_date) {
        book.published_date = new Date(book.published_date).toISOString().split('T')[0];
    }
    console.table(book)

    res.render('pages/books/editBook',{
        book : book,
})
}

async function editBookPost(req, res){
    try{
        const {id} = req.params
        const {title , author , description , published_date, enabled ,isbn } = req.body 
        const safeIsbn = isbn ==='' ? null : isbn;
        const isEnabled = enabled === 'true';
        booksQuery.updateBook( id, title, author, published_date,isbn , description,enabled)
        res.redirect('/books')

    }catch(error){
        console.error('Updating book data : ', error)
        res.status(500).send('updating book data')
    }
    


}


const deleteBookController  = async (req, res) => {
    try{
    const {id} = req.params
    await booksQuery.deleteBook(id)
    res.redirect('/books');
    }catch(error){
        console.log('Error on deleting individual books : ', error)
        res.status(500).send('Deleting form database error')
    }
    
}

async function addReviewPost(req, res) {
    const bookId = req.params.id;
    const { reviewer_name, rating, content } = req.body;

    await booksQuery.addReview(bookId, reviewer_name, rating, content )
    res.redirect(`/books/${bookId}`); 
    console.log('added')
}

module.exports = {
    getAllBooksController,
    createBookGet,
    createBookPost,
    getBook,
    editBookGet,
    editBookPost,
    deleteBookController,
    addReviewPost
}