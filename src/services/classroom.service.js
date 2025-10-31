require("dotenv").config()
const db = require("../models");
const v4 = require("../utils/handdle");


class ClassRoomService {
    async createClassRoom({ nameClass }) {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.ClassStudent.findOrCreate({
                    where: { nameClass },
                    defaults: {
                        id: v4.generateCode(8),
                        codeClass: v4.generateCode(12),
                        nameClass
                    }
                })
                return resolve({
                    error: reponsive[1] ? 0 : 1,
                    message: reponsive[1] ? "Tạo lớp thành công." : "Tạo lớp không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async classRooms() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.ClassStudent.findAll({
                    attributes: ["codeClass", "nameClass", "createdAt", "updatedAt"]
                })

                if (reponsive?.length > 0) {
                    const data = await Promise.all(
                        reponsive.map(async (item) => {
                            const { count } = await db.User.findAndCountAll({
                                where: {
                                    codeClass: item?.codeClass
                                }
                            });

                            return {
                                codeClass: item?.codeClass,
                                nameClass: item?.nameClass,
                                count,
                                createdAt: item?.createdAt,
                                updatedAt: item?.updatedAt,
                            };
                        })
                    );

                    return resolve({
                        error: reponsive ? 0 : 1,
                        message: reponsive ? "Get lớp thành công." : "Get lớp không thành công.",
                        data: data,
                    })
                }
            } catch (error) {
                reject(error);
            }
        })
    }

    async updateClassRoom(id, { nameClass }) {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.ClassStudent.update({
                    nameClass
                }, { codeClass: id })
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Update lớp thành công." : "Update lớp không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async deleteClassRoom(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.ClassStudent.destroy({
                    where: { codeClass: id }
                })
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? `Delete lớp có mã là ${id} thành công.` : "Delete lớp không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async countClassRoom() {
        return new Promise(async (resolve, reject) => {
            try {
                const count = await db.ClassStudent.count({
                })
                return resolve({
                    error: 0,
                    message: `Get thành công.`,
                    data:count
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getOneClassRoom(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const responsive = await db.ClassStudent.findOne({
                    where:{codeClass:id},
                    raw:true,
                    attributes:["nameClass"]
                })
                return resolve({
                    error: responsive ? 0 : 1,
                    message: responsive ? `Get thành công.` : 'Get không thàng công.',
                    data:responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }



}

module.exports = new ClassRoomService();