const pool = require('../pool')

async function getAllBooks(){
   
    const result = await pool.query('SELECT * FROM books')
    console.table(result.rows)

    return result.rows
}


async function insertBook(title, author, publishedDate, isbn, description) {
    const query = `
        INSERT INTO books (title, author, published_date, isbn, description)
        VALUES ($1, $2, $3, $4, $5)
    `;
    await pool.query(query, [title, author, publishedDate, isbn, description]);
}


async function selectBook(id) {
    const result = await pool.query(`SELECT * FROM books WHERE id = $1`,[id])
    console.table(result.rows)

    return result.rows[0]
}

module.exports = {
    getAllBooks,
    insertBook,
    selectBook
}