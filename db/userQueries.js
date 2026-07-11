const passport = require('passport')
const pool = require('../pool')


async function getAll(){
    const result = await pool.query('SELECT users.*, addresses.* FROM  users JOIN addresses ON users.id = addresses.user_id')
    console.log('All users from Database')
    console.table(result.rows)

    return result.rows
}


async function singleUser(id) {
    const query = `
        SELECT 
            users.id,          -- FIXED: Added this! Without it, user.id is undefined.
            users.full_name, 
            users.enabled, 
            addresses.city, 
            addresses.street, 
            addresses.country,
            users.last_login
        FROM users 
        LEFT JOIN addresses ON users.id = addresses.user_id
        WHERE users.id = $1
    `;

    const user = await pool.query(query, [id]);
    return user.rows[0];
}


async function insertUser(full_name, email, hashedPassword, country, city, street) {
    const client = await pool.connect();
    
    try {
        await client.query('BEGIN');

        const userQuery = `
            INSERT INTO users (full_name, email, password)   
            VALUES ($1, $2, $3) 
            RETURNING id;
        `;
        const userResult = await client.query(userQuery, [full_name, email, hashedPassword]);
        const userid = userResult.rows[0].id; // Ensure array indexing [0] is present

        const addressesQuery = `
            INSERT INTO addresses (user_id, country, city, street) 
            VALUES ($1, $2, $3, $4);
        `;
        await client.query(addressesQuery, [userid, country, city, street]);

        await client.query('COMMIT');
        
        // FIX: Changed 'name' to 'full_name' to stop the ReferenceError crash
        console.log('Successfully saved user:', full_name, userid); 
        return userid;

    } catch (err) {
        await client.query('ROLLBACK');
        
        // Catch duplicate database records (PostgreSQL unique error state)
        if (err.code === '23505') {
            throw new Error('Email already exists');
        }
        throw err;
    } finally {
        client.release();
    }
}

async function findUserByEmail(email){
    const query = ` SELECT * FROM users WHERE email = $1`
    const result = await pool.query(query , [email])
    return result.rows[0]
}



async function updateUser(id, name, enabled, country, city, street) {
    // 1. Update User Table (Correct)
    const userQuery = 'UPDATE users SET full_name = $1, enabled = $2 WHERE id = $3';
    await pool.query(userQuery, [name, enabled, id]);
    console.log('User profile updated!', name);

    // 2. Update Address Table (FIXED)
    // CRITICAL: Change "WHERE id = $4" to "WHERE user_id = $4"
    // We want to find the address BELONGING to this user, not the address with this ID.
    const addressQuery = 'UPDATE addresses SET country = $1, city = $2, street = $3 WHERE user_id = $4';
    await pool.query(addressQuery, [country, city, street, id]);
    
    console.log('Address updated successfully');
}

async function deleteAllUser(){
    const query = 'TRUNCATE  users  RESTART IDENTITY CASCADE'
    await pool.query(query)
}

async function deleteSingleUser(id){
    query = 'DELETE FROM users WHERE id = $1'
    await pool.query(query ,[id])
}

async function findUserId(name){
    const query  = `SELECT  id , enabled FROM users WHERE  full_name ILIKE $1 `

    const result = await pool.query(query, [name]);

    if (result.rows.length === 0) {
        return null; // Clearly return null if the array length is empty
    }
    
    return result.rows[0];
}
async function updateAvailability(id , enabled) {
    const query = `UPDATE users SET enabled = $1 WHERE id = $2`
    await pool.query(query,[ enabled , id])
}

module.exports = {
    getAll,
    singleUser,
    insertUser,
    updateUser,
    deleteAllUser,
    deleteSingleUser,
    findUserId,
    updateAvailability,
    findUserByEmail
}