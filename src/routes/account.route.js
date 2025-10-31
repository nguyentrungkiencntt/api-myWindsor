const express = require("express");
const router = express.Router();
const AccountControllers = require("../controllers/account.controller");
const User = require("../middlewares/verifyToken");

class AccountRoute {
    init() {
        router.get("/oneaccount/:codeUser", AccountControllers.oneAccount);
        router.get("/onlines/:id", AccountControllers.onlineUsers);
        router.get("/accountClass/:id", AccountControllers.accountClass);
        router.put("/accountUpdateClass/:id", AccountControllers.accountUpdateClass);
        router.delete("/accountdelete/:id", AccountControllers.accountDelete);
        router.put("/updateClass/:id", AccountControllers.updateClass);
        router.put("/update/:id",AccountControllers.updateUser);
        router.get("/ph", AccountControllers.accountPH);
        router.get("/countPH", AccountControllers.accountCountPH);
        router.get("/hv", AccountControllers.accountHV);
        router.get("/countHV", AccountControllers.accountCountHV);
        router.get("/gv", AccountControllers.accountGV);
        router.get("/countGV", AccountControllers.accountCountGV);
        router.post("/online", AccountControllers.onlineUser);
        router.get("/onlineAllUser", AccountControllers.onlineAllusers);
        router.get("/accounts", AccountControllers.viewAllAccount);
        router.get("/countuser", AccountControllers.count);
        router.post("/changpassword", User.verify, AccountControllers.changePassword);
        router.post("/editaccount", User.verify, AccountControllers.editAccount);
        router.post("/vallage", User.verify, AccountControllers.editVallage);
        router.post("/commune", User.verify, AccountControllers.editCommune);
        router.post("/district", User.verify, AccountControllers.editDistrict);
        router.post("/city", User.verify, AccountControllers.editCity);
        router.post("/country", User.verify, AccountControllers.editCountry);
        router.post("/phone", User.verify, AccountControllers.editPhone);
        router.post("/email", User.verify, AccountControllers.editEmail);
        return router;
    }
}

module.exports = new AccountRoute();
