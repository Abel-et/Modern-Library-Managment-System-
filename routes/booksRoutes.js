const express = require('express')
const bookRouter = express.Router()
const bookController = require('../controller/booksController')

const { requireAuth , authorizeRoles} = require('../middleware/authMiddleware')

bookRouter.get('/', bookController.getAllBooksController)
bookRouter.get('/create',requireAuth,authorizeRoles, bookController.createBookGet)
bookRouter.post('/create', bookController.createBookPost)
bookRouter.get('/edit/:id',requireAuth,authorizeRoles, bookController.editBookGet)
bookRouter.get('/:id',bookController.getBook)
bookRouter.post('/edit/:id', bookController.editBookPost)
bookRouter.delete('/:id', requireAuth, authorizeRoles,bookController.deleteBookController);
bookRouter.post('/:id', bookController.addReviewPost)


module.exports = bookRouter