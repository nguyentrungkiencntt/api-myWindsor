const db = require("../models/index");
const bcrypt = require("bcryptjs");
const v4 = require("../utils/handdle");
const jwt = require("jsonwebtoken");
// const twilio = require("twilio");

const { Vonage } = require("@vonage/server-sdk");
const { NOW } = require("sequelize");
require("dotenv").config();

// const accountSid = process.env.TWILIO_ACCOUNT_SID; // Lấy từ môi trường
// const authToken = process.env.TWILIO_AUTH_TOKEN; // Lấy từ môi trường
// const twilioPhoneNumber = process.env.TWILIO_PHONE_NUMBER; // Lấy từ môi trường
// const client = twilio(accountSid, authToken);

const vonage = new Vonage({
    apiKey: process.env.VONAGE_API_KEY,
    apiSecret: process.env.VONAGE_API_SECRET,
});


const hashPassword = (password) => {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(12));
}

class AuthService {
    login({ username, password }) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.findOne({
                    where: { username },
                    raw: true,
                })

                const checkPassword = responsive && bcrypt.compareSync(password, responsive.password);
                const token = checkPassword ? jwt.sign({ codeUser: responsive.codeUser, role_user: responsive.role_user }, process.env.JWT_SECRET, { expiresIn: "1d" }) : null

                // token && await db.Notiadmin.create({
                //     id: generateCode(4),
                //     codeUser: responsive?.codeUser,
                //     codeAlert: generateCode(5),
                //     codeChange: generateCode(4),
                //     isDelete: false,
                //     typeAction: "login-account"
                // })

                token && delete responsive['password']

                return relsove({
                    error: token ? 0 : 1,
                    message: token ? "Đăng nhập thành công." : responsive ? "Mật khẩu bạn nhập không đúng." : "Tài khoản chưa được đăng ký.",
                    access_token: token,
                    role_user: token ? responsive.role_user : null,
                    user: token ? responsive : null
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    register({ username, password, name, role_user, email, phone, image, birdthday, bio, gender }) {
        return new Promise(async (relsove, reject) => {

            try {
                const idUser = v4.generateUserCode(10);
                const responsive = await db.User.findOrCreate({
                    where: { username },
                    defaults: {
                        id: v4.generateCode(15),
                        codeUser: idUser,
                        avatar: image,
                        name, password: hashPassword(password), username, role_user,
                        birdthday,
                        bio,
                        gender
                    },
                    raw: true
                })

                responsive[1] && await db.Contact.findOrCreate({
                    where: { codeUser: idUser },
                    defaults: {
                        codeUser: idUser,
                        phone: phone,
                        faceUrl: '',
                        youUrl: '',
                        codeContact: v4.generateCode(5),
                        email: email
                    }
                })

                responsive[1] && await db.Address.findOrCreate({
                    where: { codeUser: idUser },
                    defaults: {
                        codeUser: idUser,
                        vallage: '',
                        commune: '',
                        district: '',
                        city: '',
                        country: ''
                    }
                })

                responsive[1] && await db.Online.findOrCreate(
                    {
                        where: { codeUser: idUser },
                        defaults: {
                            codeUser: idUser,
                            lastActive: new Date()
                        }
                    },
                )

                const coinAdd = (role_user === 'R1') ? "100000" : (role_user === 'R2') ? "1000000000" : (role_user === "R3") ? "50000" : "1000";

                responsive[1] && await db.Coin.findOrCreate({
                    where: { codeUser: idUser },
                    defaults: {
                        codeUser: idUser,
                        code: v4.generateCode(12),
                        coin: coinAdd
                    }
                })

                return relsove({
                    error: responsive[1] ? 0 : 1,
                    message: responsive[1] ? "Đăng ký thành công" : "Tài khoản đã tồn tại",
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    account(codeUser) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.User.findOne({
                    where: { codeUser },
                    attributes: { exclude: ['password'] },
                    include: [
                        { model: db.Contact, as: 'about' },
                        { model: db.Address, as: 'address' },
                        { model: db.Coin, as: 'coinUser' },
                    ],
                    raw: true,
                    nest: true
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "Lấy thông tin thành công" : "Người dùng không tồn tại",
                    data: responsive ? responsive : null,
                });

            } catch (error) {
                reject(error);
            }
        })
    }

    otp() {
        return new Promise(async (relsove, reject) => {
            try {
                let i = 0;
                let flag = false;
                do {
                    const responsive = await db.OTPStorage.create({
                        id: v4.generateCode(6),
                        codeOTP: v4.generateCode(8),
                        code: v4.createOTPAuth(6)
                    });

                    if (responsive) {
                        flag = true;
                    } else flag = false;

                } while (i < 50 && flag == true);

                return relsove({
                    error: flag ? 0 : 1,
                    message: flag ? "Create OTP success"
                        : "Create OTP fail",
                })

            } catch (error) {
                reject(error);
            }
        })
    }

    otps() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.OTPStorage.findAll({
                    attributes: ['code', 'codeOTP', 'id']
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? "GET OTP success"
                        : "GET OTP fail",
                    data: responsive ? responsive : []
                })

            } catch (error) {
                reject(error);
            }
        })
    }

    sendOTP({ to, text }) {
        return new Promise(async (relsove, reject) => {
            // try {
            //     const message = await client.messages.create({
            //         body: `Mã OTP của bạn là: ${otp}. Vui lòng không chia sẻ mã này với bất kỳ ai.`,
            //         from: '+14195154715',
            //         to: '+84336099317',
            //     });

            //     relsove({ success: true, messageSid: message.sid })

            // } catch (error) {
            //     console.error('Error sending OTP:', error);
            //     return reject(error)
            // }
            try {
                const response = await vonage.sms.send({
                    to,
                    from: "Vonage APIs",
                    text,
                });

                relsove({ success: true, response })
            } catch (error) {
                console.error(error);
                reject(error)
                // res.status(500).json({ success: false, error });
            }

        })
    }

    roles() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.Role.findAll({})
                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Lây thành công dư liệu.' : 'Lấy không thành công.',
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    nameTag({ nameTitleTag }) {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.TitleTag.create({
                    id: v4.generateCode(8),
                    codeTitleTag: v4.generateUserCode(10),
                    nameTitleTag,
                    isActive: true
                })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Tạo thành công dư liệu.' : 'Tạo không thành công.'
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    nameTags() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.TitleTag.findAll({})

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Lây thành công dư liệu.' : 'Lấy không thành công.',
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    loginWeb() {
        return new Promise(async (relsove, reject) => {
            try {

                const responsive1 = await db.LoginWeb.findOne({
                    where: { id: 1 },
                    attributes: ["count"]
                });

                const increase = (+responsive1?.count + 1) + ''

                const responsive = await db.LoginWeb.update({
                    count: increase
                }, { where: { id: 1 } })

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Update thành công dư liệu.' : 'Update không thành công.',
                })
            } catch (error) {
                reject(error);
            }
        })
    }

    loginWebs() {
        return new Promise(async (relsove, reject) => {
            try {
                const responsive = await db.LoginWeb.findOne({
                    where: { id: 1 },
                    attributes: ["count"]
                });

                return relsove({
                    error: responsive ? 0 : 1,
                    message: responsive ? 'Get thành công dư liệu.' : 'Get không thành công.',
                    data: responsive
                })
            } catch (error) {
                reject(error);
            }
        })
    }

}

module.exports = new AuthService();