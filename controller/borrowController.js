const borrowQuery = require('../db/borrowQueries')
const bookQuery = require('../db/booksQueries')
const userQuery = require("../db/userQueries")

//  tool functions 
function getDaysUntilReturn(returnDateInput) {
    // 1. Create date objects (set time to midnight 00:00:00 to avoid hour/minute mismatches)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const returnDate = new Date(returnDateInput);
    returnDate.setHours(0, 0, 0, 0);

    // 2. Calculate the difference in milliseconds
    const timeDifference = returnDate.getTime() - today.getTime();

    // 3. Convert milliseconds into total days
    // (1000ms * 60s * 60m * 24h = 86,400,000 ms in a day)
    const daysDifference = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

    return daysDifference;
}

async function checkUserExists(name){
    const user_id = await userQuery.findUserId(name)
    if(user_id === NaN){
        return null
    }
    return user_id
}

async function userBorrowsGet(req , res) {
    try{
    // fetching book id that user want to borrow 
    const book_id = req.params.id

    const book = await  bookQuery.selectBook(book_id)
    console.table(book)
    console.log('borrow page')
    const todayStr = new Date().toISOString().split('T')[0]


    res.render('pages/books/borrowBook', { book : book , today : todayStr})

    } catch (error) {
        console.error('Error rendering borrow page:', error);
        res.status(500).send('Internal Server Error');
    }

}

async function userBorrowPost(req, res) {
    const book_id = req.params.id;
    const { borrower_name, return_date } = req.body;
    
    // Generate today's date for the view
    const todayStr = new Date().toISOString().split('T')[0];

    try {
        const bookResult = await bookQuery.selectBook(book_id);
        
        // Handle case where selectBook might return an array or object
        // Adjust this line based on your specific database query return type
        const book = bookResult.rows ? bookResult.rows[0] : bookResult;

        // 1. Validate User
        const user = await checkUserExists(borrower_name);

        if (!user) {
            // Now 'book' exists, so this render will work safely
            return res.render('pages/books/borrowBook', { 
                book: book, 
                today: todayStr, 
                values: req.body, 
                alert: { type: 'user_not_found', name: borrower_name }
            });
        }

        // Assuming your user object has a property like 'enabled' or 'status'
        if (user.enabled === false) { 
            return res.render('pages/books/borrowBook', { 
                book: book, today: todayStr, values: req.body, 
                // Trigger the new modal type
                alert: { type: 'user_inactive', name: borrower_name } 
            });
        }


        // 2. Validate Date Logic
        const daysDiff = getDaysUntilReturn(return_date);
        let dateError = null;

        if (daysDiff <= 0) dateError = "Return date must be in the future.";
        else if (daysDiff > 7) dateError = "Maximum borrow limit is 7 days.";

        if (dateError) {
            return res.render('pages/books/borrowBook', { 
                book: book, 
                today: todayStr, 
                values: req.body,
                errors: { return_date: dateError }
            });
        }
        if(!book.enabled){
            return res.render('pages/books/borrowBook', { 
                book: book, 
                today: todayStr, 
                values: req.body, 
                alert: { type: 'book_unavailable', name: borrower_name }
            });
        }

        // 3. Success - Insert into Database
        await borrowQuery.insertCheckout(user.id, book_id, return_date);

        // 4 change to unavailable the books status 
        await bookQuery.updateAvailability(book_id , false)
        //  5 change to disabled the user 
        await userQuery.updateAvailability(user.id, false)
        return res.redirect('/books');

    } catch (error) {
        console.error("Checkout Error:", error);
        res.status(500).send('Internal Server Error');
    }
}


async function allCheckoutsGet(req, res) {
    try{
        const checkouts =  await borrowQuery.allCheckouts();
        res.render('pages/checkouts/checkouts', {checkouts : checkouts})
    
    }catch(error){
        console.log('get all check out erros ', error)
    }
   
}



module.exports = {
    userBorrowsGet,
    userBorrowPost,
    allCheckoutsGet
}