const services = require("../services/libary.service");
const { InterServerError } = require("../utils/error");

class LibaryController {

    async getAllBook(req, res) {
        try {
            const responsvie = await services.getAllBook();
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async getAllBookActive(req, res) {
        try {
            const responsvie = await services.getAllBookActive();
            return res.status(200).json(responsvie);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async allTopic(req, res) {
        try {
            const responsive = await services.allTopic();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async allType(req, res) {
        try {
            const responsive = await services.allType();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getOneBookType(req, res) {
        try {
            const { codeType } = req.params;
            const responsive = await services.getAllBookType(codeType);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getOneBookTopic(req, res) {
        try {
            const { codeTopic } = req.params;
            const responsive = await services.getAllBookTopic(codeTopic);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async getOneBook(req, res) {
        try {
            const { id } = req.params;
            const responsive = await services.getOneBook(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async createBook(req, res) {

        const { codeUser } = req.user;

        try {
            const responsive = await services.createBook(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async deleteBook(req, res) {
        const { id } = req.params;

        try {
            const responsive = await services.deleteBook(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async bookbrrow(req, res) {
        const { codeBook } = req.params;
        try {
            const responsive = await services.bookbrrow(req.body, codeBook);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async bookbrrows(req, res) {
        try {
            const responsive = await services.bookbrrows();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async createbooktopic(req, res) {
        try {
            const responsive = await services.createbooktopic(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async createbooktype(req, res) {
        try {
            const responsive = await services.createbooktype(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async booktypestorage(req, res) {
        try {
            const responsive = await services.booktypestorage(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async updateBook(req, res) {
        try {
            const { id } = req.params;
            const { codeUser } = req.user;
            const responsive = await services.update(req.body, id,codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async publishBook(req,res){
        try {
            const {codeBook} = req.params;
            const {status} = req.body;
            const responsive = await services.publishBook(status,codeBook);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async updateBookQuatify(req,res){
        try {
            const {codeBook} = req.params;
            const {count} = req.body;
            const responsive = await services.updateBookQuatify(count,codeBook);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }
    
    async deletebookbrrow(req,res){
        try {
            const {code} = req.params;
            const responsive = await services.deletebookbrrow(code);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

}

module.exports = new LibaryController();