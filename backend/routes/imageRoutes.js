import express from "express";
import upload from "../middleware/upload.js";
import {
  getImages,
  addImage,
  deleteImage,
} from "../controllers/imageController.js";

const router = express.Router();

router.get("/", getImages);


router.post("/", upload.array("images", 20), addImage);

router.delete("/:id", deleteImage);

export default router;