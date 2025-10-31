const express = require("express");
const router = express.Router();
const TopicControllers = require("../controllers/topicexams.controller");

class TopicRoute {
    init() {
        router.delete("/delete/:id", TopicControllers.deleteExams);
        router.get("/oneExams/:id", TopicControllers.getOneExams);
        router.get("/allQuestionExams/:codeTopic", TopicControllers.getAllTopicExams);
        router.put("/updateQuestion/:codeQuestion", TopicControllers.updateExamsQuestion);
        router.get("/getOneQuestion/:codeQuestion", TopicControllers.getOneExamsQuestion);
        router.post("/createQuestion", TopicControllers.createExamsQuestion);
        router.post("/create", TopicControllers.createExams);
        router.get("/", TopicControllers.getExams);
        return router;
    }
}

module.exports = new TopicRoute();