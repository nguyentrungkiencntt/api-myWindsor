require("dotenv").config()
const db = require("../models");
const v4 = require("../utils/handdle");


class CoinService {
    async updateCoin(codeUser, { coin }) {
        return new Promise(async (resolve, reject) => {
            try {

                const responsive = await db.Coin.findOne({
                    where: { codeUser },
                    raw: true
                })


                if (responsive) {
                    const coinTotal = (+responsive?.coin) + (+coin);

                    const reponsive = await db.Coin.update({
                        coin: coinTotal
                    }, { where: { codeUser } })
                    return resolve({
                        error: reponsive ? 0 : 1,
                        message: reponsive ? "Câp nhật coin thành công." : "Cập nhât coin không thành công.",
                    })
                } else {
                    return resolve({
                        error: 1,
                        message: "User coin không có trong bảng dư liệu.",
                    })
                }

            } catch (error) {
                reject(error);
            }
        })
    }
}

module.exports = new CoinService();