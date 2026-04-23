
// build a REST API to manage books in a store.
// schema(book model) - title=String(required, min:3), author=string(required), price=number(min:0), category=Enum(["Fiction", "Non Fiction"])
// inStock=Boolean(default:true), timestamps enabled 
// API to implement 
// POST/ books = create book(201)
// GET/ books = get all books (filters:? category=Tech, ?price=500)
// GET/BOOKS/:id = Get single book(404 if not found)
// PUT/BOOKS/:id = update
// DELETE/books/:id = delete book


const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: true,
            minlength: 3,
        },
        author: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            min: 0,
        },
        category: {
            type: String,
            enum: ["Fiction", "Non-fiction"],
        },
        inStock: {
            type: String,
            boolean: true,
        }


})


