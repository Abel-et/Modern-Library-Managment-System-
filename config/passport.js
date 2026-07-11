const passport = require('passport')
const GoogleStrategy = require('passport-google-oauth20').Strategy
const pool = require('../pool')


passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: 'http://localhost:5000/auth/google/callback'

},
    async(accessToken, refreshToken, profile,done) =>{
        const email = profile.emails[0].value;
        const full_name = profile.displayName

        try{
            
            const userCheck = await pool.query("SELECT * FROM users WHERE email = $1", [email])

            // if the user is exist
            if (userCheck.rows.length > 0){
                return done(null, userCheck.rows[0])
            }
            
            // else if the user is not exist register them without a local password(oauth account)
            const newUser = await pool.query(
                `INSERT INTO users (full_name , email, password) VALUES($1, $2, $3)`,[full_name,email,'OAUTH_GOOGLE_ACCOUNT_NO_PASSWORD']
            )

            return done(null, newUser.rows[0])
        }catch(error){
            return done(error, null)
        }
    }
))