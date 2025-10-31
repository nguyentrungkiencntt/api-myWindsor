const express = require("express");
const cors = require("cors");
const routes = require("./routes/index.route");
const database = require("./config/connect");
require("dotenv").config();
const app = express();
const port = process.env.PORT || 5000;

app.use(express.urlencoded({
    extended: false
}))
app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"]
}))

database.connect();
routes.init(app);

app.listen(port, () => {
    console.log('App is running on port ' + port);
})