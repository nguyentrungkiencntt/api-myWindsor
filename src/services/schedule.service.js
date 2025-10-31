require("dotenv").config()
const db = require("../models");
const v4 = require("../utils/handdle");


class ScheduleService {

    async getMonths() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.GradeMonth.findAll({
                    attributes: ["codeMonth", "month"]
                });
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Get tháng thi thành công" : "Get tháng thi thành công",
                    data: reponsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getYears() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.GradeYear.findAll({
                    attributes: ["codeYear", "year"]
                });
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Get tháng thi thành công" : "Get tháng thi thành công",
                    data: reponsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }
}

module.exports = new ScheduleService();