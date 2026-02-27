import Image from "../models/Image.js";

// GET all images
export const getImages = async (req, res) => {
  try {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD multiple images
export const addImage = async (req, res) => {
  try {
    const { title } = req.body;

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const imagesData = req.files.map((file) => ({
      title: title || file.originalname,
      imageUrl: `/uploads/${file.filename}`,
      category: "general",
    }));

    const savedImages = await Image.insertMany(imagesData);

    res.status(201).json(savedImages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE image
export const deleteImage = async (req, res) => {
  try {
    const image = await Image.findById(req.params.id);

    if (!image) {
      return res.status(404).json({ message: "Image not found" });
    }

    await image.deleteOne();

    res.json({ message: "Image deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};