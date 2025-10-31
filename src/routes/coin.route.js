const express = require("express");
const router = express.Router();
const CoinControllers = require("../controllers/coin.controller");


class CoinRoute {
    init() {
        router.put("/update/:id", CoinControllers.updateCoin);
        return router;
    }
}

module.exports = new CoinRoute();