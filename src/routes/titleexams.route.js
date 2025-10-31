const express = require("express");
const router = express.Router();
const TitleControllers = require("../controllers/titleexams.controller");

class TitleRoute {
    init() {
        router.get("/", TitleControllers.getExams);
        router.post("/create", TitleControllers.createExams);
        return router;
    }
}

module.exports = new TitleRoute();