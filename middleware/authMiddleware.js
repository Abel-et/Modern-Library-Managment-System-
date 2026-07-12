const jwt  = require("jsonwebtoken")

const JWT_SECRET= 'your-super-secret-key-change-this';
const ACCESS_SECRET = 'your-super-short-access-secret'
const REFRESH_SECRET = 'your-long-lived-refresh-secret'

const requireAuth = (req, res, next)=>{
    // taking the token for cookie
   const accessToken = req.cookies.accessToken
   const refreshToken = req.cookies.refreshToken

    if(accessToken){
        jwt.verify(accessToken, ACCESS_SECRET, (err, decodedToken)=>{
            if(err){
                return handleTokenRefresh(req, res, next, refreshToken)
            }else{
                console.log('User is authenticated : ',decodedToken)
                req.user = {id: decodedToken.id, role: decodedToken.role}
                next()
            }
        })
    }else{
        return handleTokenRefresh(req, res, next, refreshToken)
            }

}

function handleTokenRefresh(req, res, next, refreshToken){
    // if refresh token is not correct back to login page
    if(!refreshToken){
        return res.redirect('/login')
    }

    jwt.verify(refreshToken, REFRESH_SECRET, (err, decodedRefresh)=>{
        if(err){
            // Refresh token also dead or fake => force physical login
            console.log('Refresh token expired or invalid')
            return res.redirect('/login')
        }

        // silent success: issue a fresh access token (lasts 5min )
        const newAccessToken = jwt.sign(
            {id: decodedRefresh.id, role: decodedRefresh.role},ACCESS_SECRET,
            {expiresIn:'2m'}
        )

        res.cookie('accessToken', newAccessToken,{
            httpOnly: true,
            maxAge: 2*60*1000
        })

        req.user = {id: decodedRefresh.id, role : decodedRefresh.role}
        return next()
    })
    
}

function authorizeRoles(...allowedRoles){
    return(req, res, next)=>{
        if(!req.user){
            return res.status(401).send("unauthorized: Missing session context")
        }

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).send("forbidden: you do not have permission")
        }
        next()
    }
}

module.exports = {requireAuth , authorizeRoles ,ACCESS_SECRET, REFRESH_SECRET}