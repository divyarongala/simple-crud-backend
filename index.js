const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Product = require('./models/product.model.js')
const productRoute = require('./routes/product.route.js');

//middleware
app.use(express.json());

//routes
app.use('/api/products', productRoute)

app.get('/', (req, res) => {
    res.send("Only to print in Website, that server has been started!")
});

mongoose.connect("mongodb+srv://divyarongalaa_db_user:4ihjy1DlDlRzEeO9@backenddb.xep06w5.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB")
    .then(() => {
        console.log("DB connected");
        app.listen(3000, () => {
            console.log("Server started at port 3000!");
        });
    })
    .catch(() => {
        console.log("connection failed!");
    });