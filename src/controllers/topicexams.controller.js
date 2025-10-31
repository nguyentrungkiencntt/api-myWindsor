const services = require("../services/topicexam.service");
const { InterServerError } = require("../utils/error")

class TopicExamsController {
    async createExams(req, res) {
        try {
            const responsvie = await services.createExams(req.body);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getExams(req, res) {
        try {
            const responsvie = await services.getExams();
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getOneExams(req, res) {
        try {
            const { id } = req.params;
            const responsvie = await services.getOneExams(id);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async createExamsQuestion(req, res) {
        try {
            const responsvie = await services.createExamsQuestion(req.body);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getAllTopicExams(req, res) {
        try {
            const { codeTopic } = req.params;
            const responsvie = await services.getAllTopicExams(codeTopic);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async deleteExams(req, res) {
        try {
            const { id } = req.params;
            const responsvie = await services.deleteExams(id);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async updateExamsQuestion(req, res) {
        try {
            const { codeQuestion } = req.params;
            const responsvie = await services.updateExamsQuestion(codeQuestion,req.body);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getOneExamsQuestion(req, res) {
        try {
            const { codeQuestion } = req.params;
            const responsvie = await services.getOneExamsQuestion(codeQuestion);
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

}

module.exports = new TopicExamsController();