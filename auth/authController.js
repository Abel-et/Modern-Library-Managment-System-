const express = require('express');
const bcrypt = require('bcryptjs'); // Make sure you installed 'bcryptjs' or 'bcrypt'
const jwt = require('jsonwebtoken');
const pool = require('../pool'); // Ensure this path points to your DB connection
const router = express.Router();

const {ACCESS_SECRET, REFRESH_SECRET} = require('../middleware/authMiddleware')

// POST Route for Signup
router.post('/signup', async (req, res) => {
    // 1. Grab data from the HTML Form
    const { full_name, email, password, country, city, street } = req.body;

    try {
        // 2. Hash the password (CRITICAL FIX: You were passing the raw password before!)
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. SQL Query (FIXED: 'slq' typo and 'VALUE' syntax error)
        const sql = `INSERT INTO users (full_name, email, password, country, city, street) VALUES (?, ?, ?, ?, ?, ?)`;

        // 4. Execute Query (FIXED: Passed 'hashedPassword' instead of raw 'password')
        pool.query(sql, [full_name, email, hashedPassword, country, city, street], (err, result) => {
            if (err) {
                console.log("Inserting user error: ", err);
                // Return to stop execution if error occurs
                return res.render('signup', { error: 'Email already in use or database error.' });
            }

            // 5. Generate Token (FIXED: MySQL uses 'insertId', not 'id')
            const id = result.insertId; 
            
            const accessToken = jwt.sign({id: id, role:'user'},ACCESS_SECRET,{expiresIn:"2m"})
            const refreshToken = jwt.sign({id: id , role:'user'},REFRESH_SECRET,({expiresIn : '1d'}))

            // 6. Send Cookie store both safely in cookies
            res.cookie('accessToken', accessToken,{httpOnly:true, maxAge: 5*60*1000})
            res.cookie('refreshToken', refreshToken,{httpOnly: true, maxAge: 24*60*60*1000})
            

            // 7. Redirect to the protected page
            res.redirect('/books');
        });

    } catch (error) {
        console.log(error);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
