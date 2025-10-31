const { literal } = require("sequelize");
const db = require("../models");
const bcrypt = require("bcryptjs");


class AccountService {
    count() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.count();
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

    accountDelete(codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.destroy({
                    where: { codeUser }
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Xóa tài khoản thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    viewAllAccount() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.findAll({
                    attributes: { exclude: ['password'] },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Role, as: 'roleUser' },
                        { model: db.ClassStudent, as: 'classStudent' },
                        { model: db.Coin, as: 'coinUser' },
                    ]
                });
                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Lấy thông tin thành công" : "Không có người dùng",
                    data: responsive ? responsive : [],
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    oneAccount({ codeUser }) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.findOne({
                    where: { codeUser },
                    attributes: { exclude: ['password'] },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Role, as: 'roleUser' },
                        { model: db.Coin, as: 'coinUser' },
                    ],
                    raw: true,
                    nest: true
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Lấy thông tin thành công" : "Tài khoản không tồn tại",
                    data: responsive ? responsive : null,
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    changePassword({ newPassword }, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.update({
                    password: hashPassword(newPassword)
                }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "changepassword-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Đổi mật khẩu thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editAccount(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editVallage(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editvallage-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editCommune(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editcoummune-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editDistrict(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editdistrict-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editCity(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editcity-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editCountry(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editcountry-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editPhone(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editphone-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    editEmail(templateEdit, codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Address.update({ ...templateEdit }, {
                    where: { codeUser }
                })

                responsive[0] && await db.Notiadmin.create({
                    id: generateCode(4),
                    codeUser,
                    codeAlert: generateCode(5),
                    codeChange: generateCode(4),
                    isDelete: false,
                    typeAction: "editemail-account"
                })

                return relsove({
                    error: responsive[0] ? 0 : 1,
                    message: responsive[0] ? "Cập nhật thông tin thành công" : "Tài khoản không tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    onlineUser({ codeUser }) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Online.update({
                    lastActive: new Date()
                }, {
                    where: { codeUser }
                })
                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Cập nhật thông tin thành công" : "Cập nhật thông tin không thành công.",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    onlineUsers(codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Online.findOne({
                    where: { codeUser },
                    raw: true
                })

                const lastActive = new Date(responsive?.lastActive);
                const diff = Date.now() - lastActive.getTime();
                const isOnline = diff < 60000; // nhỏ hơn 1 phút => đang hoạt động

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Lấy thông tin thành công" : "Lấy thông tin không thành công.",
                    online: isOnline,
                    lastActive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    onlineAllusers() {
        return new Promise(async (relsove, reject) => {
            try {
                const users = await db.Online.findAll({
                    where: literal(`TIMESTAMPDIFF(SECOND, lastActive, NOW()) < 60`),
                    order: [["lastActive", "DESC"]],
                    include: [
                        {
                            model: db.User, as: 'user', attributes: ["username", "avatar", "name"],
                            include: [
                                { model: db.Role, as: "roleUser", attributes: ["value"] }
                            ]
                        }
                    ]
                });

                return relsove({
                    error: users ? 0 : 1,
                    message: users ? "Lấy thông tin thành công" : "Lấy thông tin không thành công.",
                    data: users
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    accountHV() {
        return new Promise(async (relsove, reject) => {
            try {
                const users = await db.User.findAll({
                    where: { role_user: 'R4' },
                    attributes: { exclude: ['password'] },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Role, as: 'roleUser' },
                        { model: db.ClassStudent, as: 'classStudent' },
                        { model: db.Coin, as: 'coinUser' },
                    ]
                });

                return relsove({
                    error: users ? 0 : 1,
                    message: users ? "Lấy thông tin thành công" : "Lấy thông tin không thành công.",
                    data: users
                })
            } catch (error) {
                reject(error);
            }
        })
    }
    accountGV() {
        return new Promise(async (relsove, reject) => {
            try {
                const users = await db.User.findAll({
                    where: { role_user: 'R3' },
                    attributes: { exclude: ['password'] },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Role, as: 'roleUser' },
                        { model: db.ClassStudent, as: 'classStudent' },
                        { model: db.Coin, as: 'coinUser' },
                    ]
                });

                return relsove({
                    error: users ? 0 : 1,
                    message: users ? "Lấy thông tin thành công" : "Lấy thông tin không thành công.",
                    data: users
                })
            } catch (error) {
                reject(error);
            }
        })
    }
    accountPH() {
        return new Promise(async (relsove, reject) => {
            try {
                const users = await db.User.findAll({
                    where: { role_user: 'R5' },
                    attributes: { exclude: ['password'] },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Role, as: 'roleUser' },
                        { model: db.ClassStudent, as: 'classStudent' },
                        { model: db.Coin, as: 'coinUser' },
                    ]
                });

                return relsove({
                    error: users ? 0 : 1,
                    message: users ? "Lấy thông tin thành công" : "Lấy thông tin không thành công.",
                    data: users
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    updateUser(codeUser, { name,
        username,
        gender,
        role_user,
        birdthday,
        email,
        phone, bio,
        image }) {
        return new Promise(async (relsove, reject) => {
            try {
                const { avatar } = await db.User.findOne({ where: { codeUser } })


                const users = await db.User.update({
                    username,
                    gender,
                    role_user,
                    birdthday,
                    name,
                    bio,
                    avatar: image ? image : avatar
                }, {
                    where: { codeUser }
                })

                users && await db.Contact.update({
                    email,
                    phone
                }, { where: { codeUser } })

                return relsove({
                    error: users ? 0 : 1,
                    message: users ? "Cập nhật thông tin thành công" : "Cập nhật thông tin không thành công."
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    updateClass(codeUser, { codeClass }) {
        return new Promise(async (relsove, reject) => {
            try {
                const users = await db.User.update({
                    codeClass
                }, {
                    where: { codeUser }
                })

                return relsove({
                    error: users ? 0 : 1,
                    message: users ? "Cập nhật thông tin thành công" : "Cập nhật thông tin không thành công."
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    accountClass(codeClass) {
        return new Promise(async (relsove, reject) => {
            try {
                const response = await db.User.findAll({
                    where: { codeClass },
                    attributes: {
                        exclude: ['password']
                    },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Role, as: 'roleUser' },
                        { model: db.Coin, as: 'coinUser' },
                        { model: db.ClassStudent, as: 'classStudent',attributes:["nameClass"]},
                    ]
                })

                return relsove({
                    error: response ? 0 : 1,
                    message: response ? "Get thông tin thành công" : "Get thông tin không thành công.",
                    data: response
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    accountUpdateClass(codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const response = await db.User.update({ codeClass: '' }, { where: { codeUser } })

                return relsove({
                    error: response ? 0 : 1,
                    message: response ? "Get thông tin thành công" : "Get thông tin không thành công.",
                    data: response
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    accountCountGV() {
        return new Promise(async (relsove, reject) => {
            try {
                const { count } = await db.User.findAndCountAll({
                    where: { role_user: 'R3' }
                })

                return relsove({
                    error: 0,
                    message: "Get thông tin thành công",
                    data: count
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    accountCountHV() {
        return new Promise(async (relsove, reject) => {
            try {
                const { count } = await db.User.findAndCountAll({
                    where: { role_user: 'R4' }
                })

                return relsove({
                    error: 0,
                    message: "Get thông tin thành công",
                    data: count
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    accountCountPH() {
        return new Promise(async (relsove, reject) => {
            try {
                const { count } = await db.User.findAndCountAll({
                    where: { role_user: 'R5' }
                })

                return relsove({
                    error: 0,
                    message: "Get thông tin thành công",
                    data: count
                })
            } catch (error) {
                reject(error);
            }
        })
    }


}

module.exports = new AccountService();