const services = require("../services/post.service");
const { InterServerError } = require("../utils/error")

class LibaryController {
    async getAllPost(req, res) {
        try {
            const responsvie = await services.getAllPost();
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getNewsApi(req, res) {
        try {
            const responsive = await services.getNewApi();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async createPost(req, res) {
        try {
            const responsive = await services.createPost(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async updatePost(req, res) {
        try {
            const { id } = req.params;
            const responsive = await services.updatePost(req.body, id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async detailPost(req, res) {
        try {
            const { id } = req.params;
            const responsive = await services.detailPost(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async count(req, res) {
        try {
            
            const responsive = await services.count();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async deletePost(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.deletePost(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async onNewtoUser(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.onNewtoUser(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    

}

module.exports = new LibaryController();