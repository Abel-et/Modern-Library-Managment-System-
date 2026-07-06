const express = require('express')
const bookRouter = express.Router()
const bookController = require('../controller/booksController')

bookRouter.get('/', bookController.getAllBooksController)
bookRouter.get('/create', bookController.createBookGet)
bookRouter.post('/create', bookController.createBookPost)
bookRouter.get('/edit/:id', bookController.editBookGet)
bookRouter.get('/:id',bookController.getBook)
bookRouter.post('/edit/:id', bookController.editBookPost)
bookRouter.delete('/:id', bookController.deleteBookController);
bookRouter.post('/:id', bookController.addReviewPost)


module.exports = bookRouter