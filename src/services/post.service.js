require("dotenv").config()
const db = require("../models");
const v4 = require("../utils/handdle");
const NewsAPI = require('newsapi');
const newsapi = new NewsAPI(process.env.API_KEY_NEWS);


class PostService {
    async getAllPost() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.Post.findAll({
                    include: [
                        { model: db.User, as: 'users', attributes: ['username', 'name', 'avatar'] },
                        { model: db.TitleTag, as: 'titleTag', attributes: ['nameTitleTag', 'codeTitleTag'] },
                        { model: db.Image, as: 'imagePost', attributes: ["image"] },
                    ]
                });
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Get all post success" : "Get all post failed",
                    data: reponsive ? reponsive : []
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getNewApi() {
        return new Promise(async (resolve, reject) => {
            try {
                const responsive = await fetch(`https://newsapi.org/v2/everything?domains=wsj.com&apiKey=${process.env.API_KEY_NEWS}`, {
                    method: 'GET'
                })

                const apiNew = await responsive?.json();

                return resolve({
                    error: apiNew?.status === 'ok' ? 0 : 1,
                    message: apiNew?.status === 'ok' ? 'Get data success' : 'Get data fail',
                    data: apiNew?.status === 'ok' ? apiNew.articles : []
                })

            } catch (error) {
                reject(error);
            }
        })
    }

    async createPost({ codeUser, title, des, desShort, codeTitleTag, image, tag }) {
        return new Promise(async (relsove, reject) => {
            try {

                const idImage = v4.generateCode(8);
                const id = v4.generateUserCode(6);

                const responsive = await db.Post.create({
                    id: v4.generateCode(8),
                    codeUser,
                    title,
                    des,
                    desShort,
                    codeTitleTag,
                    isDelete: false,
                    codePost: id,
                    codeImage: idImage,
                    typePost: tag,
                    isActive: true,
                });

                responsive && await db.Image.findOrCreate({
                    where: { codeImage: id },
                    defaults: {
                        id: v4.generateCode(10),
                        image,
                        codeImage: idImage,
                        typeImage: "create-post",
                        isActive: true
                    }
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? `Tạo bài viết mã ${id} thành công.` : "Tạo bài viêt không thành công."
                })
            } catch (error) {
                reject(error);
            }
        })
    }



    async updatePost({ title, des, desShort, codeUser, codeTitleTag, image, tag, codeImage }, codePost) {
        return new Promise(async (relsove, reject) => {
            try {

                if (image) {
                    const responsive = await db.Post.update({
                        title,
                        des,
                        desShort,
                        codeUser,
                        codeTitleTag,
                        typePost: tag,
                    }, { where: { codePost } })

                    await db.Image.update({
                        image
                    }, { where: { codeImage } })

                    return relsove({
                        error: responsive ? 0 : 1,
                        message: responsive ? `Cập nhât bài viết có mã ${codePost} thành công.` : "Câp nhât bài viêt không thành công."
                    })
                } else {
                    const responsive = await db.Post.update({
                        title,
                        des,
                        desShort,
                        codeTitleTag,
                        codeUser,
                        typePost: tag,
                    }, { where: { codePost } });

                    return relsove({
                        error: responsive ? 0 : 1,
                        message: responsive ? `Cập nhât bài viết có mã ${codePost} thành công.` : "Câp nhât bài viêt không thành công."
                    })
                }




            } catch (error) {
                reject(error);
            }
        })
    }

    count() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Post.count();
                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Lấy thông tin thành công" : "Không có người dùng",
                    data: responsive ? responsive : 0,
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async detailPost(codePost) {
        return new Promise(async (relsove, reject) => {
            try {



                const responsive = await db.Post.findOne({
                    where: { codePost },
                    include: [
                        { model: db.User, as: 'users', attributes: ['username', 'name', 'avatar'] },
                        { model: db.TitleTag, as: 'titleTag', attributes: ['nameTitleTag', 'codeTitleTag'] },
                        { model: db.Image, as: 'imagePost', attributes: ["image"] },
                    ]
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Lấy bài viết thành công." : "Lấy bài viêt không thành công.",
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async deletePost(codePost) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Post.destroy({
                    where: { codePost: codePost }
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Xoá bài viết thành công." : "Xoá bài viêt không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async onNewtoUser(codePost) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Post.findAll({
                    where: { codeUser: codePost },
                    include: [
                        { model: db.User, as: 'users', attributes: ['username', 'name', 'avatar'] },
                        { model: db.TitleTag, as: 'titleTag', attributes: ['nameTitleTag', 'codeTitleTag'] },
                        { model: db.Image, as: 'imagePost', attributes: ["image"] },
                    ]
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Get bài viết thành công." : "Get bài viêt không thành công.",
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }


}

module.exports = new PostService();