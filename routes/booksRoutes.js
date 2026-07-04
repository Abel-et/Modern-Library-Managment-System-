const express = require('express')
const bookRouter = express.Router()
const bookController = require('../controller/booksController')


bookRouter.get('/', bookController.getAllBooksController)
bookRouter.get('/create', bookController.createBookGet)
bookRouter.post('/create', bookController.createBookPost)
bookRouter.get('/:id',bookController.getBook)
module.exports = bookRouter