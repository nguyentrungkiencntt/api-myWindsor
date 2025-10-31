const express = require("express");
const router = express.Router();
const ScheduleControllers = require("../controllers/schedule.controller");

class ScheduleRoute {
    init() {
        router.get("/months", ScheduleControllers.getMonths);
        router.get("/years", ScheduleControllers.getYears);
        return router;
    }
}

module.exports = new ScheduleRoute();