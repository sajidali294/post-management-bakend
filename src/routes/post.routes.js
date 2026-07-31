const express = require("express");
const upload = require("../middleware/upload.middlware")
const authentication = require("../middleware/authentication.middlware");
const authorized = require("../middleware/authorized.middlware")

const{getPost, createPost, updatePost, deletePost, publishedPost} = require("../controller/post.controller");

const router= express.Router();

router.get("/", getPost);
router.post("/", authentication, authorized, upload.single('image'), createPost);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.patch("/:id/published", publishedPost);


module.exports= router