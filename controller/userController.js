
const userQuery = require('../db/userQueries')
const borrowQuery = require('../db/borrowQueries')

async function getAllUser(req, res){
    try{
         const users =  await userQuery.getAll()
    res.render('pages/index', { users: users });

    }catch(error){
        console.error('Error fetching users:',error)
        res.status(500).send('Internal server Error')
    }
   
}
async function getUser(req, res){
    try{
        const id = req.params.id;
        
        // 1. THE FIX: Stop immediately if the ID is not a number
        // This blocks "favicon.ico", "css", "js", etc.
        if (isNaN(id)) {
            return res.status(404).send("Invalid ID");
        }

        console.log("Fetching User ID:", id); // Now this will only print numbers
        
        const user = await userQuery.singleUser(id);
        

        if(!user){
            return res.status(404).send("<h1> User Not Found </h1>");
        }
        const borrowInfo  = await borrowQuery.renderBorrows(user.full_name)

        res.render('pages/users/profile',{user:user , borrow : borrowInfo})

    } catch(error){
        console.error('fetching user data error: ', error);
        res.status(500).send('internal server Error');
    }
}


async function createUserGet(req, res){
    try{
       res.render('pages/users/create')

    }catch(error){
        console.log(error)
    }
}

async function createUserPost(req, res){
    try{
        const {full_name, enabled ,country , city , street} = req.body
        const isEnabled =( enabled ==='true')

        console.log('Received from from', full_name , country, street, city)
        await userQuery.insertUser(full_name,enabled, country , city , street)
        res.redirect('/')

    }catch(error){
        console.error('Database Saving error : ', error)
        res.status(500).send('Failed to create user')
    }
  
}

async function updateUserGet(req, res){
    const id = req.params.id
    const user = await userQuery.singleUser(id)
    console.log('for update')
    console.table(user)

    if(!user){
        res.status(404).send('User Not found')
    }
    res.render('pages/users/edit', { user: user });
}
async function updateUserPost(req, res) {
    try {
        const id = req.params.id;
        const { full_name, enabled, country, city, street } = req.body;

        const isEnabled = (enabled === 'true');
        
        console.log('Starting update for User ID:', id);

        // FIXED: Added 'await'. 
        // Without this, the page redirects BEFORE the database is updated.
        await userQuery.updateUser(id, full_name, isEnabled, country, city, street);
        
        res.redirect('/');

    } catch (error) {
        console.error('Error updating user data:', error);
        res.status(500).send("Update Failed");
    }
}

async function deleteAllUsers(req, res){
    await userQuery.deleteAllUser()
    res.send(`<h1> Successfully Delete All Users !</h1>
        <meta http-equiv='refresh' content='5;url=/'>
        `)
}

async function deleteUser(req, res){

    const id = req.params.id

    await userQuery.deleteSingleUser(id)
    res.send(`<h1> Deleted Successfully !</h1>
        <meta http-equiv='refresh' content='3;url=/'>`)
}
module.exports = {
    getAllUser,
    getUser,
    createUserGet,
    createUserPost,
    updateUserGet,
    updateUserPost,
    deleteAllUsers,
    deleteUser
}