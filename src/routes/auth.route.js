const express = require("express");
const router = express.Router();
const AuthControllers = require("../controllers/auth.controller");
const User = require("../middlewares/verifyRole");
const UserToken = require("../middlewares/verifyToken");


class AuthRoute {
    init() {
        router.get("/user", UserToken.verify,AuthControllers.account);
        router.post("/login", AuthControllers.login);
        router.put("/loginweb", AuthControllers.loginWeb);
        router.get("/loginwebs", AuthControllers.loginWebs);
        router.post("/createNameTag", AuthControllers.nameTag);
        router.get("/nametag", AuthControllers.nameTags);
        router.get("/roles", AuthControllers.roles);
        router.get("/otp", AuthControllers.otp);
        router.get("/otps", AuthControllers.otps);
        router.post("/sendOtp", AuthControllers.sendOtp);
        router.post("/register", AuthControllers.register);
        return router;
    }
}

module.exports = new AuthRoute();