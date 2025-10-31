const initAuthRoute = require("./auth.route");
const initAccountRoute = require("./account.route");
const initLibaryRoute = require("./libary.route");
const initPostRoute = require("./post.route");
const initClassRoomRoute = require("./classroom.route");
const initTitleExamsRoute = require("./titleexams.route");
const initCoinRoute = require("./coin.route");
const initTopicExamsRoute = require("./topicexams.route");
const initScheduleRoute = require("./schedule.route");

class initRoutes {

    home(req,res){
        res.status(404).json("Không tìm thấy route");
    }

    init(app) {
        app.use("/api/auth",initAuthRoute.init());
        app.use("/api/titleexams",initTitleExamsRoute.init());
        app.use("/api/classroom",initClassRoomRoute.init());
        app.use("/api/coin",initCoinRoute.init());
        app.use("/api/topicexams",initTopicExamsRoute.init());
        app.use("/api/schedule",initScheduleRoute.init());
        app.use("/api/account",initAccountRoute.init());
        app.use("/api/libary",initLibaryRoute.init());
        app.use("/api/post",initPostRoute.init());
        return app.use("/",this.home);
    }

}

module.exports = new initRoutes();
