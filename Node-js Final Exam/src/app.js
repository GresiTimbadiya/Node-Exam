const express = require("express");
require('dotenv').config();
const port = process.env.PORT || 8000;

const app = express();

const dbConnect = require("./config/db");

app.use(express.urlencoded());
app.use(express.json());

app.use("/api", require("./routes/index"));

app.listen(port, (err) => {
    if (err) {  
        console.log(err);
        return false;
    }
    console.log(`Server is start on port :- ${port}`);
})