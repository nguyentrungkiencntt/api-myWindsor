const db = require("../models");
const { generateCode } = require("../utils/handdle");

class LibaryService {
    async getAllBook() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.Book.findAll({
                    include: [
                        { model: db.Image, as: 'imageBook', attributes: ["id", "image"] },
                        { model: db.BookTopic, as: 'topic', attributes: ["nameTopic"] },
                        { model: db.SaveBooks, as: 'quatify', attributes: ["count"] },
                    ]
                });
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Get all book success" : "Get all book failed",
                    data: reponsive ? reponsive : []
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getAllBookActive() {
        return new Promise(async (resolve, reject) => {
            try {
                const reponsive = await db.Book.findAll({
                    where: { isActive: true },
                    include: [
                        { model: db.Image, as: 'imageBook', attributes: ["id", "image"] },
                        { model: db.BookTopic, as: 'topic', attributes: ["nameTopic"] },
                        { model: db.SaveBooks, as: 'quatify', attributes: ["count"] },
                    ]
                });
                return resolve({
                    error: reponsive ? 0 : 1,
                    message: reponsive ? "Get all book success" : "Get all book failed",
                    data: reponsive ? reponsive : []
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async getAllBookTopic(codeTopic) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Book.findAll({
                    where: {
                        codeTopic,
                        isActive: true
                    },
                    include: [
                        { model: db.BookTopic, as: 'topic', attributes: ['nameTopic'] },
                        { model: db.Image, as: 'imageBook', attributes: ['image'] },
                        { model: db.SaveBooks, as: 'quatify', attributes: ['count'] },
                    ]
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Get all book of topic' : 'Get fail',
                    data: responsive
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async getAllBookType(codeType) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Book.findAll({
                    where: {
                        codeType,
                        isActive: true
                    },
                    include: [
                        { model: db.BookTopic, as: 'topic', attributes: ['nameTopic'] },
                        { model: db.Image, as: 'imageBook', attributes: ['image'] },
                        { model: db.SaveBooks, as: 'quatify', attributes: ['count'] },
                    ]
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Get all book type success" : "Get book type fall",
                    data: responsive ? responsive : []
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async getOneBook(codeBook) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Book.findOne({
                    where: {
                        codeBook,
                        isActive: true
                    },
                    include: [
                        { model: db.Image, as: 'imageBook', attributes: ['image'] },
                        { model: db.SaveBooks, as: 'quatify', attributes: ['count'] },
                    ]
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Get one book success" : "Get one book fall",
                    data: responsive ? responsive : {}
                })

            } catch (error) {
                reject(error)
            }
        })
    }


    async deleteBook(id) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Book.findOne({
                    where: {
                        codeBook: id
                    }
                })
                responsive && await db.Book.destroy({
                    where: { codeBook: id }
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Xoá thành công." : "Xoá không thành công.",
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async bookbrrow({ name, phone, quatify }, codeBook) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.BookBrrow.create({
                    id: generateCode(4),
                    codeBook,
                    name,
                    phone,
                    count: quatify
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Đăng ký muợn sách thành công." : "Đăng ký muợn không thành công.",
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async createBook({
        title,
        author,
        codeTopic,
        codeType,
        publishouse,
        yearpublish,
        numberPage,
        laguage,
        posStorage,
        desShort,
        des,
        image
    }, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const codeImage = generateCode(9);
                const idBook = generateCode(8);
                const idCodeBook = generateCode(4);
                const responsive = await db.Book.create({
                    title,
                    author,
                    codeTopic,
                    codeType,
                    publishouse,
                    yearpublish,
                    numberPage,
                    laguage,
                    desShort,
                    posStorage,
                    des,
                    id: idBook,
                    codeBook: idCodeBook,
                    codeImage,
                    isActive: true,
                    codeUser
                });

                responsive && await db.SaveBooks.create({
                    codeBook: idCodeBook,
                    count: "1",
                    code: generateCode(8)
                })

                responsive && await db.Image.create({
                    id: generateCode(4),
                    codeImage,
                    image: image,
                    typeImage: "create-book",
                    isActive: true
                })

                // responsive && await db.Notiadmin.create({
                //     id: generateCode(4),
                //     codeUser,
                //     codeAlert: generateCode(5),
                //     codeChange: generateCode(4),
                //     isDelete: false,
                //     typeAction: "create-book"
                // })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? `Thêm sách với mã ${idBook} thành công.` : "Thêm sách không thành công.",
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async update({
        title,
        author,
        codeTopic,
        codeType,
        publishouse,
        yearpublish,
        numberPage,
        laguage,
        posStorage,
        desShort,
        des,
        image
    }, codeBook, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {

                if (codeTopic === '') {
                    return relsove({
                        error: 1,
                        message: 'Bạn vui lòng nhập chủ đề sách.'
                    })
                }

                if (codeType === '') {
                    return relsove({
                        error: 1,
                        message: 'Bạn vui lòng nhập thê loại sách.'
                    })
                }
                const codeImage = generateCode(9);


                if (image !== '') {
                    const responsive = await db.Book.update({
                        title,
                        author,
                        codeTopic,
                        codeType,
                        publishouse,
                        yearpublish,
                        numberPage,
                        laguage,
                        desShort,
                        posStorage,
                        des,
                        codeImage,
                        isActive: true,
                        codeUser
                    }, { where: { codeBook } });

                    responsive && image !== '' && await db.Image.create({
                        id: generateCode(4),
                        codeImage,
                        image: image,
                        typeImage: "update-book",
                        isActive: true
                    })

                    return relsove({
                        error: responsive ? 0 : 1,
                        message: responsive ? `Cập nhật sách mã ${codeBook} thành công.` : "Cập nhật sách không thành công.",
                    });
                } else {
                    const responsive = await db.Book.update({
                        title,
                        author,
                        codeTopic,
                        codeType,
                        publishouse,
                        yearpublish,
                        numberPage,
                        laguage,
                        desShort,
                        posStorage,
                        des,
                        isActive: true,
                        codeUser
                    }, { where: { codeBook } });

                    return relsove({
                        error: responsive ? 0 : 1,
                        message: responsive ? `Cập nhật sách mã ${codeBook} thành công.` : "Cập nhật sách không thành công.",
                    });
                }





                // responsive && await db.Notiadmin.create({
                //     id: generateCode(4),
                //     codeUser,
                //     codeAlert: generateCode(5),
                //     codeChange: generateCode(4),
                //     isDelete: false,
                //     typeAction: "create-book"
                // })



            } catch (error) {
                reject(error)
            }
        })
    }

    async allTopic() {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive = await db.BookTopic.findAll({})

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'All Topic' : "FAIL!",
                    data: responsive

                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async allType() {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive = await db.BookType.findAll({})

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'All Type' : 'Fail',
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    async createbooktopic({ nameTopic }) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.BookTopic.findOrCreate({
                    where: { nameTopic },
                    defaults: {
                        id: generateCode(10),
                        codeTopic: generateCode(8),
                        nameTopic
                    }
                })

                return relsove({
                    error: responsive[1] ? 0 : 1,
                    message: responsive[1] ? "Tạo chủ đề sách thành công." : "Tên chủ đề sách bị trùng không tạo thêm.",
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async createbooktype({ nameType }) {
        return new Promise(async (relsove, reject) => {
            try {
                const idCode = generateCode(8);

                const responsive = await db.BookType.findOrCreate({
                    where: { nameType },
                    defaults: {
                        id: generateCode(10),
                        codeType: idCode,
                        nameType,
                        codeTopic: ''
                    }
                })

                responsive[1] && await db.BookTypeStorage.create({
                    id: generateCode(10),
                    code: generateCode(8),
                    codeType: idCode,
                    count: ''
                })

                return relsove({
                    error: responsive[1] ? 0 : 1,
                    message: responsive[1] ? "Tạo thể loại sách thành công." : "Tên thể loại sách bị trùng không tạo thêm.",
                })

            } catch (error) {
                reject(error)
            }
        })
    }

    async booktypestorage({ codeType, count }) {
        return new Promise(async (relsove, reject) => {
            try {
                if (codeType !== '#') {
                    const responsive = await db.BookTypeStorage.update({
                        count: count
                    }, {
                        where: { codeType }
                    })

                    return relsove({
                        error: responsive ? 0 : 1,
                        message: responsive ? `Thêm số lượng mã ${codeType} thành công.` : "Thêm số lượng không thành công.",
                    })
                } else {
                    return relsove({
                        error: 1,
                        message: "Không được phép chọn.",
                    })
                }

            } catch (error) {
                reject(error)
            }
        })
    }

    async publishBook(status, codeBook) {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive = await db.Book.update({
                    isActive: status
                }, {
                    where: { codeBook }
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Thay đổi thành công.' : 'Thay đổi không thành công.'
                })
            } catch (error) {
                reject(error)
            }
        })
    }

    async updateBookQuatify(count, codeBook) {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive = await db.SaveBooks.update({
                    count: count
                }, {
                    where: { codeBook }
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Cập nhât thành công.' : 'Câp nhât không thành công.'
                })
            } catch (error) {
                reject(error)
            }
        })
    }

    async bookbrrows() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Book.findAll({
                    attributes: ["title"],
                    include: [
                        { model: db.BookBrrow, as: 'bookbrrow', attributes: ["createdAt", "name", "id", "phone", "count", "codeBook"] },
                        { model: db.Image, as: 'imageBook', attributes: ['image'] },
                    ]
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Lấy thành công.' : 'Lấy không thành công.',
                    data: responsive
                })


            } catch (error) {
                reject(error)
            }
        })
    }

    async deletebookbrrow(code) {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive1 = await db.BookBrrow.findOne({
                    where: { id: code }
                })

                if (responsive1) {
                    const responsive = await db.BookBrrow.destroy({
                        where: { id: code }
                    })

                    return relsove({
                        error: responsive ? 0 : 1,
                        message: responsive ? 'Xoá thành công.' : 'Xoá không thành công.',
                    })
                }


            } catch (error) {
                reject(error)
            }
        })
    }
}

module.exports = new LibaryService();