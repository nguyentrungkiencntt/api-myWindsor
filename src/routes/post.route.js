const express = require("express");
const router = express.Router();
const PostControllers = require("../controllers/post.controller");

class PostRoute {
   init() {
      router.put("/update/:id",PostControllers.updatePost);
      router.delete("/delete/:id",PostControllers.deletePost);
      router.get("/onNewtoUser/:id",PostControllers.onNewtoUser);
      router.get("/detail/:id",PostControllers.detailPost);
      router.get("/news",PostControllers.getNewsApi);
      router.get("/count",PostControllers.count);
      router.get("/all",PostControllers.getAllPost);
      router.post("/create",PostControllers.createPost);
      return router;
   }
}

module.exports = new PostRoute();