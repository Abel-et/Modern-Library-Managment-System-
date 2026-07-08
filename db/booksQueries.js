const pool = require('../pool')

async function getAllBooks(){
    const result = await pool.query('SELECT * FROM books')
    console.table(result.rows)
    return result.rows.sort((a, b) =>  b.published_date - a.published_date )
}


async function insertBook(title, author, publishedDate, isbn, description ,enabled) {
    const query = `
        INSERT INTO books (title, author, published_date, isbn, description,enabled)
        VALUES ($1, $2, $3, $4, $5 ,$6)
    `;
    await pool.query(query, [title, author, publishedDate, isbn, description, enabled]);
}


async function selectBook(id) {
    const result = await pool.query(`SELECT * FROM books WHERE id = $1`,[id])
    console.table(result.rows)

    return result.rows[0]
}
async function getReviewer(id){
    const reviewsResult = await pool.query(
        'SELECT * FROM reviews WHERE book_id = $1 ORDER BY published_date DESC', 
        [id]
    );

    return reviewsResult.rows;


}
 async function updateBook(id, title, author, publishedDate, isbn, description, enabled){
   const query = `
    UPDATE books 
    SET 
        title = $1, 
        author = $2, 
        published_date = $3, 
        isbn = $4, 
        description = $5 ,
        enabled = $6
    WHERE id = $7
`;

    await pool.query(query , [title , author , publishedDate, isbn,description,enabled, id])
    console.log('Successfully Updated')

 }

 async function updateAvailability(id , enabled){
    const query =  `UPDATE books  
                    SET enabled = $1 
                    WHERE id = $2`
    await pool.query(query , [enabled, id ])

 }
 async function getBookReviews(id) {
    const { rows } = await pool.query(
        `
        SELECT
            books.title,
            reviews.reviewer_name,
            reviews.rating,
            reviews.content
        FROM books
        JOIN reviews
        ON books.id = reviews.book_id
        WHERE books.id = $1
        `,
        [id]
    );

    return rows;
}

async function getReviewer(id){
    const query  = `SELECT reviewer_name ,content, rating, published_date FROM  reviews WHERE book_id = $1`
    const review = await pool.query(query, [id])
    console.table(review)
    return review.rows
}


const deleteBook = async (id) =>{
    const deleteQuery = 'DELETE FROM books WHERE id = $1';
     await pool.query(deleteQuery, [id])
}

const addReview = async (bookId, reviewer_name, rating, content)=>{
      try {
        await pool.query(
            `INSERT INTO reviews (book_id, reviewer_name, rating, content) 
             VALUES ($1, $2, $3, $4)`,
            [bookId, reviewer_name, rating, content]
        );

        
    } catch (err) {
        console.error(err);
       
    }

}
module.exports = {
    getAllBooks,
    insertBook,
    selectBook,
    updateBook,
    getReviewer,
    getBookReviews,
    deleteBook,
    addReview,
    updateAvailability
}