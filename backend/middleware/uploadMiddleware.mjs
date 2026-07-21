import multer from "multer";
import cloudinary from "../config/cloudinary.mjs";

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "foodbridge",
        allowed_formats: ["jpg", "jpeg", "png"],
    },
});

const upload = multer({
    storage,
});

export default upload;