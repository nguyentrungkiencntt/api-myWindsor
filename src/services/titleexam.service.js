require("dotenv").config()
const db = require("../models");
const v4 = require("../utils/handdle");


class TitleExamService {

    async createExams({ nameExams }) {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.TitleExams.findOrCreate({
                    where: { nameExams },
                    defaults: {
                        nameExams,
                        codeExams: v4.generateCode(8),
                    }
                })
                return resolve({
                    error: reponsive[1] ? 0 : 1,
                    message: reponsive[1] ? "Tạo bài thi thành công" : "Tạo bài thi thành công",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getExams() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.TitleExams.findAll({})
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Get bài thi thành công" : "Get bài thi thành công",
                    data: reponsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }
}

module.exports = new TitleExamService();