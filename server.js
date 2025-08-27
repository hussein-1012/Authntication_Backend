require('dotenv').config();
const express = require('express');
const connectDB = require('./config/dbconnect');
const cors = require('cors');
const mongoose = require('mongoose');
const corsOptions = require('./config/corsOptions');
const cookieParser = require('cookie-parser');
const path = require('path');

const homePage = require("./routes/roote");
const Authentication = require("./routes/authRoutes");
const Users = require("./routes/userRoutes");

const app = express();
const PORT = process.env.port || 4000
connectDB();

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

app.use('/',homePage);
app.use('/auth', Authentication);
app.use('/users', Users);


app.all(/.*/, (req, res) => {
    res.status(404);

    if (req.accepts('html')) {
        res.sendFile(path.join(__dirname, 'views', '404.html'));
    } 
    else if (req.accepts('json')) {
        res.json({ message: "404 Not Found" });
    } 
    else {
        res.type('txt').send("404 Not Found");
    }
});


mongoose.connection.once("open", ()=> {
    console.log("Connected to MongoDB");
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
    });
});

mongoose.connection.on("error", (err)=>{
    console.error(err);
});