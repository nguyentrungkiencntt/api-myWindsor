const services = require("../services/account.service");
const { InterServerError } = require("../utils/error");

class AccountController {
    // API [GET] /api/account/countuser  : count all user 
    async count(req, res) {
        try {
            const responsive = await services.count();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [DELETE] /api/account/accountdelete  : delete account
    async accountDelete(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.accountDelete(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [GET] /api/account/accounts  : view all account
    async viewAllAccount(req, res) {
        try {
            const responsive = await services.viewAllAccount();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [GET] /api/account/oneaccount  : view infor account
    async oneAccount(req, res) {
        try {
            const responsive = await services.oneAccount(req.params);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/changepassword  : change password account
    async changePassword(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.changePassword(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/editaccount  : edit account
    async editAccount(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editAccount(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/vallage  : edit vallage account
    async editVallage(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editVallage(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/commune  : edit commune account
    async editCommune(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editCommune(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/district  : edit district account
    async editDistrict(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editDistrict(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/city  : edit city account
    async editCity(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editCity(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/country  : edit country account
    async editCountry(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editCountry(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/phone  : edit phone account
    async editPhone(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editPhone(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    // API [POST] /api/account/email  : edit email account
    async editEmail(req, res) {
        try {
            const { codeUser } = req.user;
            const responsive = await services.editEmail(req.body, codeUser);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async onlineUser(req, res) {
        try {
            const responsive = await services.onlineUser(req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async onlineUsers(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.onlineUsers(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async onlineAllusers(req, res) {
        try {
            const responsive = await services.onlineAllusers();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async accountHV(req, res) {
        try {
            const responsive = await services.accountHV();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async accountPH(req, res) {
        try {
            const responsive = await services.accountPH();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async accountGV(req, res) {
        try {
            const responsive = await services.accountGV();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async updateUser(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.updateUser(id,req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async updateClass(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.updateClass(id,req.body);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async accountClass(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.accountClass(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async accountUpdateClass(req, res) {
        try {
            const {id} = req.params;
            const responsive = await services.accountUpdateClass(id);
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }

    async accountCountGV(req, res) {
        try {
            
            const responsive = await services.accountCountGV();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }
    
    async accountCountPH(req, res) {
        try {
            
            const responsive = await services.accountCountPH();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }
    async accountCountHV(req, res) {
        try {
            
            const responsive = await services.accountCountHV();
            return res.status(200).json(responsive);
        } catch (error) {
            return res.status(500).json(InterServerError)
        }
    }
}

module.exports = new AccountController();