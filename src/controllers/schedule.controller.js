const services = require("../services/schedule.service");
const { InterServerError } = require("../utils/error")

class ScheduleController {
    async getMonths(req, res) {
        try {
            const responsvie = await services.getMonths();
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getYears(req, res) {
        try {
            const responsvie = await services.getYears();
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    

}

module.exports = new ScheduleController();