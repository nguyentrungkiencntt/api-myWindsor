const services = require("../services/coin.service");
const { InterServerError } = require("../utils/error")

class CoinController {
    async updateCoin(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.updateCoin(id,req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    


}

module.exports = new CoinController();