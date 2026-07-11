const express = require('express');
const bcrypt = require('bcryptjs'); // Ensure you use 'bcryptjs' if that's what you installed
const jwt = require('jsonwebtoken');
const pool = require('../pool'); // Correct path to your DB connection
const router = express.Router();
const userQuery = require('../db/userQueries');
const passport = require('passport')
require('../config/passport')


router.get('/auth/google', passport.authenticate('google',{scope :['profile', 'email']}))

router.get('/auth/google/callback',
    passport.authenticate('google',{session: false , failureRedirect:'/login'}),
    (req, res)=>{
        const user = req.user
        const token = jwt.sign({id: user.id,
            role: user.role
        } ,  JWT_SECRET,{expiresIn :'1d'})

        res.cookie('jwt', token, {
            httpOnly: true,
            maxAge: COOKIE_EXPIRY
        })
        res.redirect('/books')
    }
)




const JWT_SECRET = 'your-super-secret-key-change-this';
const COOKIE_EXPIRY = 24 * 60 * 60 * 1000; 

// 1. GET Signup Page (Render the EJS form)
router.get('/signup', (req, res) => {
    res.render('pages/auth/signup'); // Ensure signup.ejs is in views/ or views/pages/auth/
});

// 2. POST Signup Logic (Create the account)
router.post('/signup', async (req, res) => {
    const { full_name, email, password, country, city, street } = req.body;

    try {
        // A. Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // B insert user data addresses and return user id 
        const user_id = await userQuery.insertUser(full_name,email, hashedPassword,country, city, street)
        const user = await userQuery.findUserId(user_id)


            // C. Create Token
            const token = jwt.sign({ id: user_id, role : user.role}, JWT_SECRET, {
                expiresIn: '1m'
            });

            // D. Set Cookie
            res.cookie('jwt', token, {
                httpOnly: true,
                maxAge: COOKIE_EXPIRY
            });

            // E. Redirect to a PROTECTED route
            return res.redirect('/books');
        

    } catch (error) {
        console.log(error);
        res.status(500).send('Server Error');
    }
});


// =========++ login work +++=============


// 3. GET Login Page
router.get('/login', (req, res) => {
    res.render('pages/auth/login');
});

router.post('/login' , async(req, res)=>{
    const {email , password} = req.body

    try{
        const user = await userQuery.findUserByEmail(email)
        // check the user is exists 
        if(!user){
            return res.status(400).send('Invalid email or password')
        }

        // check the password match to on database password
        const isPassword = await bcrypt.compare(password, user.password)
        if(!isPassword){ return res.status(400).send('Invalid email or password')}

        // full verified the user so creating session
        const token = jwt.sign({id: user.id, role : user.role},JWT_SECRET, { expiresIn: '1d'})

        // set the secure cookie 
        res.cookie('jwt', token,{
            httpOnly: true,
            maxAge: COOKIE_EXPIRY
        })

        //send them to protected route
        res.redirect('/books')
    }catch(err){
        console.log('Login error', err)
        res.status(500).send('server Error')
    }
})

// 4. Logout Logic
router.get('/logout', (req, res) => {
    res.cookie('jwt', '', { maxAge: 1 }); // Delete cookie
    if(req.session){
        req.session.destroy((err)=>{
            if(err) console.log('error destroying session: ' ,err)
        })
    }
    res.redirect('/login')
    ;
});

module.exports = router;
