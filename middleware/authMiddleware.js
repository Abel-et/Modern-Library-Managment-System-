const jwt  = require("jsonwebtoken")

const JWT_SECRET= 'your-super-secret-key-change-this';

const requireAuth = (req, res, next)=>{
    // taking the token for cookie
    const token = req.cookies.jwt

    if(token){
        jwt.verify(token, JWT_SECRET, (err, decodedToken)=>{
            if(err){
                console.log('verifying jwt error ', jwt.message)
                res.redirect('/login')
            }else{
                console.log('User is authenticated : ',decodedToken)
                req.user = {id: decodedToken.id, role: decodedToken.role}
                next()
            }
        })
    }else{
        res.redirect('/login')
    }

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

module.exports = {requireAuth , authorizeRoles}