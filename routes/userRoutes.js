const express = require('express')
const router = express.Router()
const userController = require('../controller/userController')


// 1. STATIC GET ROUTES (Fixed words)
router.get('/', userController.getAllUser);
router.get('/create', userController.createUserGet);
router.get('/deleteAll', userController.deleteAllUsers);


// 2. SPECIFIC DYNAMIC GET ROUTES (Path + ID)
router.get('/edit/:id', userController.updateUserGet);
router.get('/delete/:id', userController.deleteUser);


// 3. GENERIC GET ROUTE (The Catch-All)
router.get('/:id', userController.getUser);

// 4. POST ROUTES (Form Submissions)
router.post('/create', userController.createUserPost);
router.post('/edit/:id', userController.updateUserPost);





module.exports = router