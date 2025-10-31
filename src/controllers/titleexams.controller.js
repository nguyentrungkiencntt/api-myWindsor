const services = require("../services/titleexam.service");
const { InterServerError } = require("../utils/error")

class TitleExamsController {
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

    

}

module.exports = new TitleExamsController();