const express = require("express");
const router = express.Router();
const ClassControllers = require("../controllers/classroom.controller");


class ClassRoomRoute {
    init() {
        router.delete("/delete/:id", ClassControllers.deleteClassRoom);
        router.put("/update/:id", ClassControllers.updateClassRoom);
        router.get("/one/:id", ClassControllers.getOneClassRoom);
        router.get("/classrooms", ClassControllers.classRooms);
        router.post("/create", ClassControllers.createClassRoom);
        router.get("/count", ClassControllers.countClassRoom);
        return router;
    }
}

module.exports = new ClassRoomRoute();