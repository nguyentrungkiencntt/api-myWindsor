const services = require("../services/classroom.service");
const { InterServerError } = require("../utils/error")

class ClassRoomController {
    async createClassRoom(req, res) {
        try {
            const responsive = await services.createClassRoom(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async classRooms(req, res) {
        try {
            const responsive = await services.classRooms();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async updateClassRoom(req, res) {
        try {

            const {id} = req.params;
            const responsive = await services.updateClassRoom(id,req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async deleteClassRoom(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.deleteClassRoom(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async countClassRoom(req, res) {
        try {
            const responsive = await services.countClassRoom();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async getOneClassRoom(req, res) {
        try {
            const {id} = req.params;
             const responsive = await services.getOneClassRoom(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }


}

module.exports = new ClassRoomController();