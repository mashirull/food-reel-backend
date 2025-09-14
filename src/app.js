// create server
const express =  require('express');
const connectDB = require('./db/db')
const cookieParser =  require('cookie-parser')
const authRouter =  require('./routes/auth.routes')
const app = express();

const dotenv = require('dotenv');
dotenv.config({path : './.env'})

connectDB();

app.use(cookieParser())
app.use(express.json())

app.get('/' , (req,res) => {
    res.send("Hello World")
})

app.use('/api/auth' , authRouter)

module.exports = app