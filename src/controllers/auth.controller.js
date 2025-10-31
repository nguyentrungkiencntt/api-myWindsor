const services = require("../services/auth.service");
const { InterServerError } = require("../utils/error");

class AuthController {
    // API [POST] /api/auth/login  : login in account
    async login(req, res, next) {
        try {
            const responsive = await services.login(req.body);
            res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    // API [POST] /api/auth/register  : register new account
    async register(req, res) {
        try {
            const responsive = await services.register(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    // API[POST] /api/auth/account  : get account current
    async account(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.account(codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async otp(req, res) {
        try {
            const responsive = await services.otp();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async otps(req, res) {
        try {
            const responsive = await services.otps();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError);
        }
    }

    async sendOtp(req, res) {
        try {

            if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

            const { to, text } = req.body;


            const responsive = await services.sendOTP(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async roles(req, res) {
        try {
            const responsive = await services.roles();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }
    async nameTag(req, res) {
        try {
            const responsive = await services.nameTag(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async nameTags(req, res) {
        try {
            const responsive = await services.nameTags();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async loginWeb(req, res) {
        try {

            const responsive = await services.loginWeb();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async loginWebs(req, res) {
        try {
            const responsive = await services.loginWebs();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }
}

module.exports = new AuthController();