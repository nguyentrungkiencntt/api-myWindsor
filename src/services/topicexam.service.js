require("dotenv").config()
const db = require("../models");
const v4 = require("../utils/handdle");


class TopicExamService {
    async createExams({ hours, nameTopic, codeClass, numberTest, dateTest, hoursTest, dateExprice, codeUser, hoursExprice }) {
        return new Promise(async (resolve, reject) => {
            try {

                const idTopic = v4.generateCode(8);

                const reponsive = await db.TopicExam.findOrCreate({
                    where: { nameTopic },
                    defaults: {
                        hours, nameTopic, codeClass, numberTest, dateTest, hoursTest, dateExprice, codeUser, hoursExprice,
                        codeTopic: idTopic,
                        id: v4.generateUserCode(12)
                    }
                })

                reponsive[1] && await Promise.all(
                    Array.from({ length: +numberTest }, async (_, i) => {
                        await db.Question.create({
                            id: v4.generateUserCode(12),
                            codeTopic: idTopic,
                            codeQuestion: v4.generateUserCode(12),
                            nameQuestion: 'Câu ' + (i + 1),
                            codeSet: v4.generateUserCode(12),
                            answer: '',
                            codeTitle: '',
                            image: ''
                        })
                    })
                )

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
                const reponsive = await db.TopicExam.findAll({
                    include: [
                        {
                            model: db.User,
                            as: "userExam",
                            attributes: ["name", "username"]
                        },
                    ]
                })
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

    async getOneExams(id) {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.TopicExam.findOne({
                    where: { codeTopic: id }
                })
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

    async getAllTopicExams(codeTopic) {
        return new Promise(async (resolve, reject) => {
            try {
                const responsive = await db.TopicExam.findOne({
                    where: { codeTopic },
                    include: [
                        {
                            model: db.Question,
                            as: "questions",
                            attributes: ["codeQuestion", "nameQuestion", "codeSet", "title", "image", "answer"],
                            include: [
                                {
                                    model: db.ListQuestion,
                                    as: "answers",
                                    attributes: ["codeSentense", "nameSentense", "id"]
                                },
                            ]
                        }
                    ],
                    order: [[{ model: db.Question, as: "questions" }, "nameQuestion", "ASC"]],
                    nest: true,
                });

                return resolve({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Get bài thi thành công" : "Không tìm thấy bài thi",
                    data: responsive,
                })
            } catch (error) {
                reject(error);
            }
        })
    }



    async createExamsQuestion({ image, codeTopic, codeSet, codeQuestion, answer, titleA, titleB, titleC, titleD, title }) {
        return new Promise(async (relsove, reject) => {
            try {
                let imageSer = '';
                const arrayListQuestion = [{ name: 'A', title: titleA }, { name: 'B', title: titleB }, { name: 'C', title: titleC }, { name: 'D', title: titleD }]

                if (image) {
                    imageSer = image;
                }
                const resposnive = await db.Question.update({
                    image: imageSer,
                    answer,
                    title
                }, { where: { codeQuestion } })

                resposnive && await Promise.all(
                    arrayListQuestion.map(async (item) => {
                        await db.ListQuestion.create({
                            id: v4.generateUserCode(10),
                            codeTopic,
                            codeQuestion,
                            codeSet,
                            codeSentense: item?.name,
                            nameSentense: item?.title,
                        });
                    })
                );


                return relsove({
                    error: resposnive ? 0 : 1,
                    message: resposnive ? 'Tạo câu hỏi thành công.' : "Tạo câu hỏi không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async updateExamsQuestion(codeQuestion, { image, codeSet, answer, titleA, titleB, titleC, titleD, title }) {
        return new Promise(async (relsove, reject) => {
            try {
                let imageSer = '';
                const arrayListQuestion = [{ name: 'A', title: titleA }, { name: 'B', title: titleB }, { name: 'C', title: titleC }, { name: 'D', title: titleD }]

                if (image) {
                    imageSer = image;
                }
                const resposnive = await db.Question.update({
                    image: imageSer,
                    answer,
                    title
                }, { where: { codeQuestion } })

                resposnive && await Promise.all(
                    arrayListQuestion.map(async (item) => {
                        await db.ListQuestion.update({
                            id: v4.generateUserCode(10),
                            codeTopic,
                            codeQuestion,
                            codeSet,
                            codeSentense: item?.name,
                            nameSentense: item?.title,
                        }, { where: { codeQuestion } });
                    })
                );


                return relsove({
                    error: resposnive ? 0 : 1,
                    message: resposnive ? 'Tạo câu hỏi thành công.' : "Tạo câu hỏi không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getOneExamsQuestion(codeQuestion) {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive = await db.Question.findOne({
                    where: { codeQuestion },
                    attributes: ["codeQuestion", "nameQuestion", "codeSet", "title", "image", "answer"],
                    include: [
                        {
                            model: db.ListQuestion,
                            as: "answers",
                            attributes: ["codeSentense", "nameSentense", "id"]
                        },
                    ]
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Lấy câu hỏi thành công.' : "Lấy câu hỏi không thành công.",
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async deleteExams(codeTopic) {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive = await db.TopicExam.destroy({
                    where: { codeTopic }
                })

                responsive && await db.Question.destroy({
                    where: { codeTopic }
                })

                responsive && await db.ListQuestion.destroy({
                    where: { codeTopic }
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Xoá thành công.' : "Xoá không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }
}

module.exports = new TopicExamService();