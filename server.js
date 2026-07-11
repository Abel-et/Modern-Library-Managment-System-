const express = require('express')
const path = require('path')
require('dotenv').config();
const methodOverride = require('method-override');
const cookieParser = require('cookie-parser')
const {requireAuth} = require('./middleware/authMiddleware')

const app = express()

// middleware parses the cookie header and populate req.cooke
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(express.static(path.join(__dirname,'public')))
app.use(methodOverride('_method'))



app.set('view engine', 'ejs')
app.set('views', './views')




// logical routers 
const router  = require('./routes/userRoutes')
const booksRouter  = require('./routes/booksRoutes')
const borrowRouter = require('./routes/borrowRoutes')
const authRouter = require('./routes/authRoutes')

app.use(authRouter)
app.use('/books', requireAuth, booksRouter)
app.use('/checkouts', requireAuth, borrowRouter)
app.use('/',requireAuth, router)



const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>{
    console.log('running on port 5000')
})