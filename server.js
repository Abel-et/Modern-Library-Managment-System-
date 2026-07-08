const express = require('express')
const path = require('path')
require('dotenv').config();
const methodOverride = require('method-override');

const app = express()
app.set('view engine', 'ejs')
app.set('views', './views')
app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({extended: true}))
app.use(methodOverride('_method'))


// logical routers 
const router  = require('./routes/userRoutes')
const booksRouter  = require('./routes/booksRoutes')
const borrowRouter = require('./routes/borrowRoutes')


app.use('/books',booksRouter)
app.use('/checkouts', borrowRouter)
app.use('/' , router)



const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>{
    console.log('running on port 5000')
})