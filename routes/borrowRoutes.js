const express = require('express')
const router = express.Router()
const borrowController = require('../controller/borrowController')

router.get('/' , borrowController.allCheckoutsGet)
router.get('/:id', borrowController.userBorrowsGet)
router.post('/:id', borrowController.userBorrowPost)
module.exports = router