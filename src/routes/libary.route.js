const express = require("express");
const router = express.Router();
const LibaryibaryController = require("../controllers/libary.controller");
const User = require("../middlewares/verifyToken");
class LibaryRoute {
   init() {
      router.post("/brrow/:codeBook", LibaryibaryController.bookbrrow);
      router.delete("/delete/:id", LibaryibaryController.deleteBook);
      router.delete("/deletebookbrrow/:code", LibaryibaryController.deletebookbrrow);
      router.put("/update/:id", User.verify,LibaryibaryController.updateBook);
      router.put("/publish/:codeBook", LibaryibaryController.publishBook);
      router.put("/countBooks/:codeBook", LibaryibaryController.updateBookQuatify);
      router.get("/oneTopic/:codeTopic", LibaryibaryController.getOneBookTopic);
      router.get("/oneType/:codeType", LibaryibaryController.getOneBookType);
      router.get("/oneBook/:id", LibaryibaryController.getOneBook);
      router.get("/bookbrrows", LibaryibaryController.bookbrrows);
      router.post("/createbooktopic", LibaryibaryController.createbooktopic);
      router.post("/booktypestorage", LibaryibaryController.booktypestorage);
      router.post("/createbooktype", LibaryibaryController.createbooktype);
      router.get("/allIsActive", LibaryibaryController.getAllBookActive);
      router.get("/all", LibaryibaryController.getAllBook);
      router.get("/topics", LibaryibaryController.allTopic);
      router.get("/types", LibaryibaryController.allType);
      router.post("/create", User.verify, LibaryibaryController.createBook);
      return router;
   }
}

module.exports = new LibaryRoute();