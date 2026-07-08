const pool =  require('../pool')


async function insertCheckout(user_id , book_id , return_date){
    const query = `INSERT INTO checkouts
    (user_id , book_id , return_date)
     VALUES($1 , $2 , $3) `
     await pool.query(query , [user_id, book_id, return_date])
     console.log('Successfully inserted into checkouts ')
}


async function renderBorrows(name){
    const query = `SELECT distinct books.title, return_date
                    FROM checkouts 
                    JOIN books ON books.id = checkouts.book_id 
                    JOIN users ON users.id = checkouts.user_id 
                    WHERE users.full_name = $1;
`
    const result = await pool.query(query , [name])
    console.table(result)

    return result.rows
}

async function allCheckouts(){
    const query = `SELECT DISTINCT                                                          users.full_name, 
            books.title, 
            checkouts.return_date,
            addresses.city, 
            addresses.street 
        FROM checkouts
        JOIN users ON checkouts.user_id = users.id 
        JOIN books ON checkouts.book_id = books.id 
        JOIN addresses ON addresses.user_id = users.id;
`
    const result = await pool.query(query)
    console.table(result.rows)

    return result.rows
}
module.exports = {
    insertCheckout,
    renderBorrows,
    allCheckouts
}